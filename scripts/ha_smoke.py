"""Install into an empty, temporary Home Assistant in CI and exercise its public API."""

import asyncio
from contextlib import asynccontextmanager
from importlib.metadata import version
from pathlib import Path
import secrets
import shutil
import socket
import sys
from tempfile import TemporaryDirectory

from aiohttp import ClientError, ClientSession

DOMAIN = "medication_manager"
SOURCE = Path(__file__).resolve().parents[1] / "custom_components" / DOMAIN
ENTRIES = "/api/config/config_entries"


@asynccontextmanager
async def running(config, session):
    process = await asyncio.create_subprocess_exec(
        sys.executable, "-m", "homeassistant", "--config", str(config), "--skip-pip",
        cwd=config,
    )
    try:
        for _ in range(120):
            if process.returncode is not None:
                raise RuntimeError("Home Assistant exited during setup")
            try:
                # HTTP can accept requests before custom integrations finish loading.
                if "Authorization" in session.headers:
                    async with session.get(ENTRIES + "/entry") as response:
                        if response.status == 200 and any(
                            entry["domain"] == DOMAIN and entry["state"] == "loaded"
                            for entry in await response.json()
                        ):
                            break
                else:
                    async with session.get("/api/onboarding") as response:
                        if response.status == 200:
                            break
            except ClientError:
                pass
            await asyncio.sleep(1)
        else:
            raise TimeoutError("Home Assistant did not become ready")
        yield
    finally:
        if process.returncode is None:
            process.terminate()
            try:
                await asyncio.wait_for(process.wait(), 40)
            except TimeoutError:
                process.kill()
                await process.wait()


async def setup(session, url):
    async with session.post("/api/onboarding/users", json={
        "client_id": url, "name": "Example", "username": "example",
        "password": secrets.token_urlsafe(32), "language": "en",
    }) as response:
        response.raise_for_status()
        code = (await response.json())["auth_code"]
    async with session.post("/auth/token", data={
        "grant_type": "authorization_code", "code": code, "client_id": url,
    }) as response:
        response.raise_for_status()
        session.headers["Authorization"] = "Bearer " + (await response.json())["access_token"]

    async with session.post(ENTRIES + "/flow", json={"handler": DOMAIN}) as response:
        response.raise_for_status()
        flow = await response.json()
        assert flow["type"] == "form"
    async with session.post(ENTRIES + "/flow/" + flow["flow_id"], json={}) as response:
        response.raise_for_status()
        result = await response.json()
        assert result["type"] == "create_entry"
        return ENTRIES + "/entry/" + result["result"]["entry_id"]


@asynccontextmanager
async def commands(session):
    async with session.ws_connect("/api/websocket") as ws:
        assert (await ws.receive_json())["type"] == "auth_required"
        await ws.send_json({"type": "auth", "access_token": session.headers["Authorization"][7:]})
        assert (await ws.receive_json())["type"] == "auth_ok"
        number = 0

        async def send(action="read", current=None, **data):
            nonlocal number
            number += 1
            if current:
                data.update(revision=current["revision"], version=current["version"])
            await ws.send_json({
                "id": number, "type": DOMAIN + "/plans", "action": action,
                "plan": current["id"] if current else "", "data": data,
            })
            reply = await asyncio.wait_for(ws.receive_json(), 15)
            assert reply["success"], reply.get("error")
            return reply["result"]

        yield send


async def test_install(config, session, url):
    async with running(config, session):
        entry = await setup(session, url)
        async with session.get("/medication-manager-static/panel.js") as response:
            response.raise_for_status()
            assert await response.read() == (SOURCE / "www/panel.js").read_bytes()
        print("Installed via config flow and verified the panel")
        async with commands(session) as send:
            empty = await send()
            assert not empty["plans"]
            plan = await send("create", empty, mode="example", name="Example", ui_language="en")
            plan = await send("gap", plan, start=plan["start"], items=[
                {"date": plan["start"], "name": "Alpha", "slot": 0, "amount": "1"}
            ])
            assert len(plan["gaps"]) == 1
            plan = await send("fill_demo", plan, week=plan["start"])
            assert next(row for row in plan["rows"] if row["name"] == "Alpha")["qty"] == 78
            plan = await send("resolve", plan, index=0, deduct=True)
            assert not plan["gaps"]
            assert next(row for row in plan["rows"] if row["name"] == "Alpha")["qty"] == 77
        print("Verified partial fill and replenishment over WebSocket")
        async with commands(session) as send:
            plan = await send("prepared", plan, week=plan["start"])
            assert next(row for row in plan["rows"] if row["name"] == "Alpha")["qty"] == 77
            for name in ("Beta", "Delta"):
                plan = await send("deliver_demo", plan, name=name, amount="30")
            assert not plan["fill_options"][1]["missing"]
            plan = await send("fill_demo", plan, week=plan["start"], count=2)
            assert next(row for row in plan["rows"] if row["name"] == "Alpha")["qty"] == 63
        print("Verified an already counted box and two future bookings")
        async with session.post(entry + "/reload") as response:
            response.raise_for_status()
        async with commands(session) as send:
            assert (await send())["id"] == plan["id"]
        print("Reload succeeded")
    async with running(config, session):
        async with commands(session) as send:
            saved = await send()
            assert saved["id"] == plan["id"] and saved["version"] == plan["version"]
            await send("test", saved, target="ha")
            saved = await send("settings", saved, **{**saved["options"], "sensors": True})
            for _ in range(20):
                async with session.get("/api/states") as response:
                    response.raise_for_status()
                    sensors = [item["entity_id"] for item in await response.json()
                               if item["entity_id"].startswith("sensor.medication_")]
                if len(sensors) == 4 + 2 * len(saved["rows"]):
                    break
                await asyncio.sleep(0.5)
            else:
                raise AssertionError(f"Expected plan and item sensors, saw {len(sensors)}")
            print("Verified local notification request and opt-in sensors")
            backup = await send("export", saved)
            restored = await send("create", saved, mode="backup", name="Copy", backup=backup)
            assert restored["id"] != saved["id"]
            original = await send("archive", restored)
            archived = await send("delete_plan", original, confirm="Example")
            assert not archived["id"] and len(archived["plans"]) == 1
            assert archived["plans"][0]["archived"]
            archived["id"] = restored["id"]
            assert not (await send("delete_plan", archived, confirm="Copy"))["plans"]
        async with session.delete(entry) as response:
            response.raise_for_status()
        print("Verified restart, backup restore, archiving, deletion and removal")


async def main():
    print("Home Assistant", version("homeassistant"))
    with TemporaryDirectory() as folder:
        config = Path(folder)
        shutil.copytree(SOURCE, config / "custom_components" / DOMAIN)
        with socket.socket() as sock:
            sock.bind(("127.0.0.1", 0))
            port = sock.getsockname()[1]
        url = f"http://127.0.0.1:{port}"
        (config / "configuration.yaml").write_text(
            "homeassistant:\n  name: Example\n  time_zone: Europe/Berlin\n"
            f"http:\n  server_host: 127.0.0.1\n  server_port: {port}\n"
            "api:\nfrontend:\nconfig:\nonboarding:\n"
        )
        async with ClientSession(base_url=url) as session:
            await test_install(config, session, url + "/")


if __name__ == "__main__":
    asyncio.run(main())
