"""Medication Manager. Enforce plan permissions on the server for every command."""

import asyncio
import logging
from pathlib import Path

from .messages import CONFLICT, INVALID, STALE, error_message
from .plans import allowed, change, migrate, normalize, reminder, scoped
from .transfer import portable

DOMAIN = "medication_manager"
SIGNAL = DOMAIN + "_updated"
URL = "/medication-manager-static/panel.js?v=1.0.0-rc.1"
_LOGGER = logging.getLogger(__name__)


def _validate_config(config):
    """Allow an empty YAML entry for existing installations."""
    from homeassistant.helpers import config_validation as cv

    return cv.empty_config_schema(DOMAIN)(config)


CONFIG_SCHEMA = _validate_config


async def async_setup(hass, config):
    import voluptuous as vol
    from homeassistant.components import persistent_notification as bell
    from homeassistant.components import websocket_api
    from homeassistant.components.http import StaticPathConfig
    from homeassistant.config_entries import SOURCE_IMPORT
    from homeassistant.helpers.dispatcher import async_dispatcher_send
    from homeassistant.helpers.storage import Store
    from homeassistant.util import dt

    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                "/medication-manager-static", str(Path(__file__).parent / "www"), False
            )
        ]
    )
    store = Store(hass, 1, DOMAIN + ".v1", private=True, atomic_writes=True)
    db = await store.async_load()
    if db is None:
        db = await Store(hass, 1, DOMAIN + ".plans", private=True).async_load()
        if db is None:
            db = migrate(
                await Store(hass, 1, DOMAIN + ".testplan", private=True).async_load(),
                await Store(hass, 1, DOMAIN + ".demo").async_load(),
            )
        await store.async_save(normalize(db))
    lock = asyncio.Lock()

    def targets():
        return ["ha"] + sorted(
            k
            for k in hass.services.async_services().get("notify", {})
            if k.startswith("mobile_app_")
        )

    async def send(key, target, message):
        if target == "ha":
            bell.async_create(
                hass,
                message,
                title="Medication Manager",
                notification_id=DOMAIN + "_" + key,
            )
        elif target in targets():
            await hass.services.async_call(
                "notify",
                target,
                {"title": "Medication Manager", "message": message},
                blocking=True,
            )
        else:
            raise ValueError("Ziel nicht verfügbar.")

    async def persist(new):
        nonlocal db
        await store.async_save(new)
        db = new
        async_dispatcher_send(hass, SIGNAL)

    async def tick(now):
        if not runtime["active"]:
            return
        if not now.hour and not now.minute:
            async_dispatcher_send(hass, SIGNAL)
        async with lock:
            for key, entry in tuple(db["plans"].items()):
                message = reminder(entry, now)
                if not message:
                    continue
                opts = entry["settings"]
                stamp = now.date().isoformat()
                sent = {k: v for k, v in entry.get("sent", {}).items() if v == stamp}
                channels = [opts["target"], *opts["others"]]
                for channel in channels:
                    if channel in sent:
                        continue
                    try:
                        await asyncio.wait_for(send(key, channel, message), 12)
                        sent[channel] = stamp
                    except Exception:
                        if now.minute % 15 == 0:
                            _LOGGER.warning("Notification delivery failed")
                if sent != entry.get("sent", {}):
                    changed = {**entry, "sent": sent}
                    if all(t in sent for t in channels):
                        changed["lastSent"] = stamp
                    await persist({**db, "plans": {**db["plans"], key: changed}})

    runtime = hass.data[DOMAIN] = dict(active=False, db=lambda: db, tick=tick)

    @websocket_api.websocket_command(
        {
            vol.Required("type"): "medication_manager/plans",
            vol.Required("action"): str,
            vol.Optional("plan", default=""): str,
            vol.Optional("data", default=dict): dict,
        }
    )
    @websocket_api.async_response
    async def ws(hass, connection, msg):
        async with lock:
            op, key, payload = msg["action"], msg["plan"], msg["data"]
            language = payload.get("ui_language", "de")

            def reject(code, message):
                connection.send_error(msg["id"], code, error_message(message, language)[:300])

            user = connection.user
            if not runtime["active"] or not allowed(db, key, user, op):
                reject("unauthorized", "Kein Zugriff.")
                return
            today = dt.now().date()
            try:
                new = db
                users = []
                if user.is_admin:
                    users = [
                        dict(id=u.id, name=u.name or u.id)
                        for u in await hass.auth.async_get_users()
                        if not u.is_admin and not u.system_generated and u.is_active
                    ]
                if op == "export":
                    connection.send_result(msg["id"], portable(db["plans"][key]))
                    return
                if op == "test":
                    if key not in db["plans"] or db["plans"][key]["archived"]:
                        raise ValueError("Kein aktiver Plan.")
                    try:
                        await asyncio.wait_for(
                            send(
                                key + "_test",
                                payload["target"],
                                "Test · Medication Manager",
                            ),
                            12,
                        )
                    except Exception:
                        raise ValueError("Test fehlgeschlagen.") from None
                elif op != "read":
                    if op == "settings" and set(payload.get("access", {})) - {
                        u["id"] for u in users
                    }:
                        raise ValueError("Unbekannter Benutzer.")
                    new, key = await hass.async_add_executor_job(
                        change, db, key, op, payload, today, targets()
                    )
                    normalize(new)
                result = scoped(new, key, user, today, targets())
                if new is not db:
                    await persist(new)
                    if op in ("archive", "settings", "delete_plan"):
                        bell.async_dismiss(hass, DOMAIN + "_" + msg["plan"])
                    if op == "delete_plan":
                        bell.async_dismiss(hass, DOMAIN + "_" + msg["plan"] + "_test")
                    if (
                        key
                        and op not in ("archive", "delete_plan")
                        and db["plans"][key]["settings"]["sensors"]
                    ):
                        hass.bus.async_fire(
                            "medication_manager_changed",
                            {"plan": key, "action": op.removesuffix("_demo")},
                        )
                connection.send_result(msg["id"], {**result, "users": users})
            except ValueError as exc:
                message = str(exc)
                code = "conflict" if message in (CONFLICT, STALE) else "invalid_input"
                reject(code, message)
            except (TypeError, KeyError, AttributeError, OverflowError, IndexError):
                reject("invalid_input", INVALID)

    websocket_api.async_register_command(hass, ws)
    if DOMAIN in config and not hass.config_entries.async_entries(DOMAIN):
        hass.async_create_task(
            hass.config_entries.flow.async_init(
                DOMAIN, context={"source": SOURCE_IMPORT}, data={}
            )
        )
    return True


async def async_setup_entry(hass, entry):
    from homeassistant.components import frontend, panel_custom
    from homeassistant.helpers.event import async_track_time_change

    runtime = hass.data[DOMAIN]
    await panel_custom.async_register_panel(
        hass,
        "medikamente",
        "medication-manager-panel",
        sidebar_title="Medikamente" if hass.config.language.split("-")[0].lower() == "de" else "Medication",
        sidebar_icon="mdi:pill",
        module_url=URL,
        require_admin=False,
    )
    frontend.add_extra_js_url(hass, URL)
    entry.async_on_unload(async_track_time_change(hass, runtime["tick"], second=0))
    await hass.config_entries.async_forward_entry_setups(entry, ["sensor"])
    runtime["active"] = True
    return True


async def async_unload_entry(hass, entry):
    from homeassistant.components import frontend

    if not await hass.config_entries.async_unload_platforms(entry, ["sensor"]):
        return False
    hass.data[DOMAIN]["active"] = False
    frontend.async_remove_panel(hass, "medikamente")
    frontend.remove_extra_js_url(hass, URL)
    return True
