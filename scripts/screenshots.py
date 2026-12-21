"""Capture the bundled panel in Chrome using only the built-in example plan."""

from datetime import date
from pathlib import Path
from types import SimpleNamespace

from playwright.sync_api import sync_playwright

from custom_components.medication_manager.model import initial
from custom_components.medication_manager.plans import migrate, normalize, scoped

PANEL = Path("custom_components/medication_manager/www/panel.js")
OUTPUT = Path("previews")


def example(language, weeks):
    day = date(2027, 1, 10)
    state = initial(day)
    state["duration"] = weeks * 7
    state["stock"]["Beta"] = 40 * 4
    for name in ("Gamma", "Eta"):
        for slots in state["meds"][name]["slots"]:
            slots[2], slots[0] = slots[0], 0
    if weeks == 2:
        for name in ("Eta", "Delta", "Epsilon"):
            del state["meds"][name], state["stock"][name]
    db = normalize(migrate(None, state))
    options = db["plans"]["demo"]["settings"]
    options.update(name="Example plan" if language == "en" else "Beispielplan",
                   target="ha", language=language)
    return dict(scoped(db, "demo", SimpleNamespace(is_admin=True), day, ["ha"]), users=[])


def check_alignment(page):
    """Measure rendered text, including short names above longer stock counts."""
    for width in (1120, 390, 320):
        page.set_viewport_size({"width": width, "height": 900})
        for tab in (1, 2, 0):
            page.locator("nav button").nth(tab).click()
            rows = page.locator(".stock .item .med").evaluate_all("""items => {
                const start = element => {
                    const range = document.createRange();
                    range.selectNodeContents(element);
                    return range.getBoundingClientRect().left;
                };
                return items.map(item => {
                    const name = item.querySelector("strong");
                    const detail = item.querySelector("small");
                    return [name.parentElement.getBoundingClientRect().left,
                            start(name), detail.textContent ? start(detail) : null];
                });
            }""")
            assert len(rows) >= 2, (width, tab, rows)
            expected = rows[0][0]
            assert all(abs(x - expected) < 1 for row in rows for x in row if x is not None), (
                width, tab, rows
            )
    page.set_viewport_size({"width": 1120, "height": 1180})


def check_dose_entry(page, language):
    """Exercise the keyboard and copy action on a new medication."""
    page.locator("nav button").nth(1).click()
    page.locator(".stock .between button.chip").first.click()
    doses = page.locator("dialog .dose input")
    doses.first.wait_for()
    assert doses.count() == 28
    doses.nth(1).click(position={"x": 4, "y": 12})
    page.keyboard.type("1")
    assert doses.nth(1).input_value() == "1"
    page.keyboard.press("Shift+Tab")
    page.keyboard.type("00" + (",5" if language == "de" else ".5"))
    assert doses.first.input_value() == ("0,5" if language == "de" else "0.5")
    for index in range(1, 28):
        page.keyboard.press("Tab")
        assert doses.nth(index).evaluate("el => el.matches(':focus')"), index
    page.keyboard.press("Tab")
    copy = page.locator("dialog .dose + button")
    assert copy.evaluate("el => el.matches(':focus')")
    page.keyboard.press("Shift+Tab")
    assert doses.last.evaluate("el => el.matches(':focus')")
    doses.nth(2).click()
    page.keyboard.press("Home")
    page.keyboard.type("10")
    assert doses.nth(2).input_value() == "10"
    doses.nth(3).click()
    page.keyboard.press("End")
    page.keyboard.type(".25")
    copy.click()
    assert doses.evaluate_all("els => els.map(el => el.value)") == [
        "0,5" if language == "de" else "0.5", "1", "10", "0.25"
    ] * 7


def capture(browser, language, weeks):
    page = browser.new_page(viewport={"width": 1120, "height": 1180},
                            device_scale_factor=1.5, locale=language)
    page.set_default_timeout(8000)
    page.set_content('<!doctype html><body style="margin:0;background:#0b141f">'
                     '<medication-manager-panel></medication-manager-panel></body>')
    page.add_script_tag(content=PANEL.read_text(), type="module")
    page.evaluate("""async ([language, data]) => {
        await customElements.whenDefined("medication-manager-panel");
        const panel = document.querySelector("medication-manager-panel");
        panel.hass = {language, user: {id: "example"}, callWS: async () => data};
    }""", [language, example(language, weeks)])
    page.locator(".boxTile.next").wait_for()
    if weeks == 1:
        check_alignment(page)
        bounds = page.locator("main").bounding_box()
        page.set_viewport_size({"width": 1120, "height": round(bounds["y"] + bounds["height"])})
        page.screenshot(path=OUTPUT / f"overview-{language}.png")
        check_dose_entry(page, language)
    else:
        page.locator(".boxTile.next").click()
        page.locator(".gapPick").filter(has_text="Alpha").click()
        page.locator(".gapDays button").nth(1).click()
        page.locator(".gapPick").filter(has_text="Beta").click()
        assert page.locator(".gapDays b").count() == 2
        dialog = page.locator("dialog[open]")
        assert dialog.evaluate("e => e.scrollHeight <= e.clientHeight + 1")
        dialog.screenshot(path=OUTPUT / f"box-{language}.png")
    page.close()


if __name__ == "__main__":
    OUTPUT.mkdir(exist_ok=True)
    with sync_playwright() as driver:
        browser = driver.chromium.launch(channel="chrome")
        for lang in ("en", "de"):
            for duration in (1, 2):
                capture(browser, lang, duration)
        browser.close()
