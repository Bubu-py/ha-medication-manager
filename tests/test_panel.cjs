const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
// Exercise the compiled Lit templates and handlers without a live HA instance.
const week = (morning) => Array.from({ length: 7 }, () => [morning, 0, 0, 0]);
const fixture = {
  role: "admin",
  duration: 14,
  box: 1,
  boxes: 1,
  sunday: "2026-12-20",
  end: "2027-01-03",
  start: "2026-12-21",
  periods: [{ box: 1, start: "2026-12-21", end: "2027-01-03" }],
  rows: [
    { name: "Alpha", slots: week(4) },
    { name: "Beta", slots: week(8) },
    { name: "Theta", slots: null },
    { name: "Delta", slots: week(4), pause: ["2026-12-28", "2026-12-28"] },
  ],
  gaps: [],
  plans: [
    { id: "import", name: "Mein Plan" },
    { id: "demo", name: "Beispielplan", archived: true },
  ],
};
fixture.rows[0].slots[0][2] = 2;
const elements = new Map();
const runtime = {
  Event,
  window: {
    dispatchEvent() {},
    localStorage: {
      data: new Map(),
      getItem(key) {
        return this.data.get(key);
      },
      setItem(key, value) {
        this.data.set(key, value);
      },
      removeItem(key) {
        this.data.delete(key);
      },
    },
  },
  HTMLElement: class {},
  CSSStyleSheet: class {},
  document: { createTreeWalker() {}, createComment() {} },
  customElements: {
    get(k) {
      return elements.get(k);
    },
    define(k, v) {
      elements.set(k, v);
    },
  },
  FormData: class {
    constructor(form) {
      return new Map(Object.entries(form));
    }
  },
};
vm.runInNewContext(
  fs.readFileSync("custom_components/medication_manager/www/panel.js", "utf8"),
  runtime,
);
const Panel = elements.get("medication-manager-panel");
const panel = new Panel();
panel.renderRoot = { querySelector: () => ({ scrollTop: 0 }) };
panel.s = fixture;
panel.hass = { language: "de" };
panel.op = "gap";
function templates(tree) {
  if (Array.isArray(tree)) return tree.flatMap(templates);
  if (!tree?.values || !Array.isArray(tree.values)) return [];
  return [tree, ...tree.values.flatMap(templates)];
}
const parts = () => templates(panel.form(panel.s));
const find = (key) => parts().filter((x) => x.strings?.join(" ").includes(key));
const click = (node) => node.values.find((x) => typeof x === "function")();
const dose = (key) =>
  find('class="gapDose"').find((x) =>
    x.values.some((y) => typeof y === "string" && y.includes(key)),
  );
const submit = (data = {}) =>
  panel.submit({ preventDefault() {}, target: data });
let request;
panel.run = async (...args) => {
  request = args;
};
(async () => {
  const picker = (value) =>
    panel.languagePicker().values.find((v) => typeof v === "function")({
      target: { value },
    });
  panel.hass = { language: "de-CH", user: { id: "a" } };
  assert.equal(panel.tabs[0], "Übersicht");
  picker("en");
  assert.equal(panel.tabs[0], "Overview");
  assert.equal(panel.modalTitle(), "Box details");
  assert.equal(panel.num(0.25), "0.25");
  assert.ok(dose("Morning · Alpha"));
  assert.equal(panel.stock({ qty: 1 }), "1 unit");
  assert.equal(panel.units(2, true), "2 units");
  assert.equal(panel.units(0.5), "0.5 units");
  assert.equal(panel.historyTitle("Geändert · Beispiel"), "Updated · Beispiel");
  assert.equal(
    panel.historyNote({ note: "Bestand offen", note_en: "Stock unknown" }),
    "Stock unknown",
  );
  assert.equal(
    panel.historyNote({ note: "Notiz vom Mittwoch" }),
    "Notiz vom Mittwoch",
  );
  assert.equal(panel.historyTitle("Box 3 · übernommen"), "Box 3 · imported");
  const Card = elements.get("medication-stock-card");
  const card = new Card();
  card.localName = "medication-stock-card";
  card.hass = panel.hass;
  card.s = {
    options: { name: "Demo" },
    rows: [{ name: "Alpha", qty: 0.25, count: 1 }],
  };
  const text = () =>
    templates(card.render())
      .flatMap((x) => x.values)
      .filter((v) => typeof v === "string")
      .join(" ");
  assert.match(text(), /0\.25 .*1 fill/);
  panel.hass = { language: "de", user: { id: "b" } };
  assert.equal(panel.tabs[0], "Übersicht");
  card.hass = panel.hass;
  assert.match(text(), /0,25 .*1 Befüllung/);
  panel.hass = { language: "de", user: { id: "a" } };
  assert.equal(panel.tabs[0], "Overview");
  picker("auto");
  assert.equal(runtime.window.localStorage.data.size, 0);
  assert.equal(panel.tabs[0], "Übersicht");
  panel.hass.language = "fr";
  assert.equal(panel.tabs[0], "Overview");
  picker("de");
  assert.equal(panel.num(0.25), "0,25");
  assert.equal(panel.units(1, true), "1 Stk.");
  panel.hass.language = "de";
  picker("auto");
  console.log("OK: languages, per-user preferences, cards and history");
  function insert(value, position, text) {
    const field = {
      value, selectionEnd: position,
      setSelectionRange(start, end) {
        this.selectionStart = start;
        this.selectionEnd = end;
      },
    };
    const event = { currentTarget: field, inputType: "insertText" };
    panel.beforeDoseInput(event);
    field.value = value.slice(0, position) + text + value.slice(position);
    field.selectionStart = position + text.length;
    panel.normalizeDose(event);
    return [field.value, field.selectionStart];
  }
  for (const pos of [0, 1]) {
    assert.deepEqual(insert("0", pos, "1"), ["1", 1]);
    assert.deepEqual(insert("0", pos, "10"), ["10", 2]);
    assert.deepEqual(insert("0", pos, ",5"), ["0,5", 3]);
    assert.deepEqual(insert("0", pos, ".25"), ["0.25", 4]);
  }
  assert.deepEqual(insert("1", 1, "0"), ["10", 2]);
  assert.deepEqual(insert("0,5", 2, "2"), ["0,25", 3]);
  console.log("OK: dose entry on either side of zero, fractions and caret position");
  assert.equal(find('class="gapWeeks"').length, 1);
  assert.ok(dose("Morgens · Alpha"));
  assert.ok(!dose("Morgens · Theta"));
  const buttons = () =>
    find("aria-pressed").filter(
      (x) =>
        x.strings.join(" ").includes("aria-label") &&
        !x.strings.join(" ").includes("gapPick"),
    );
  assert.equal(buttons().length, 7);
  click(dose("Morgens · Alpha"));
  assert.equal(panel.draft.length, 1);
  click(dose("Morgens · Alpha"));
  assert.equal(panel.draft.length, 0);
  const weeks = find("aria-pressed").filter((x) => x.values.includes("Woche"));
  assert.equal(weeks.length, 2);
  click(weeks[1]);
  assert.equal(panel.period, 7);
  assert.ok(!dose("Morgens · Delta"));
  click(dose("Morgens · Alpha"));
  click(dose("Abends · Alpha"));
  assert.equal(panel.draft[1].amount, "0,5");
  click(buttons()[1]);
  assert.equal(panel.period, 8);
  assert.ok(!dose("Abends · Alpha"));
  click(dose("Morgens · Beta"));
  assert.equal(panel.draft.length, 3);
  panel.draft[2].amount = "0,3";
  await submit();
  assert.ok(panel.err && !request);
  panel.draft[2].amount = "0,75";
  await submit();
  assert.equal(request[0], "gap");
  assert.deepEqual(JSON.parse(JSON.stringify(request[1].items)), [
    { name: "Alpha", date: "2026-12-28", slot: 0, amount: "1" },
    { name: "Alpha", date: "2026-12-28", slot: 2, amount: "0.5" },
    { name: "Beta", date: "2026-12-29", slot: 0, amount: "0.75" },
  ]);
  console.log(
    "OK: day selection, morning/evening, +/-, pause, PRN, fractions and batch submit",
  );
  assert.ok(templates(panel.preparedButton(panel.s)).length);
  assert.equal(templates(panel.preparedButton({ ...panel.s, rotation_conflict: true })).length, 0);
  assert.equal(templates(panel.preparedButton({ ...panel.s, periods: [{ booked: true }] })).length, 0);
  panel.op = "prepared";
  panel.s.rows[0].lead = 21;
  assert.equal(panel.modalTitle(), "Vorbereitete Box übernehmen");
  assert.equal(find("<select").length, 1);
  for (const choice of ["", "14"]) {
    await submit({ reset_lead: choice });
    assert.equal(request[0], "prepared");
    assert.equal(request[1].week, panel.s.start);
    assert.equal(request[1].reset_lead, choice === "" ? undefined : Number(choice));
  }
  console.log("OK: prepared box confirmation and optional reorder lead");
  panel.op = "fill_demo";
  panel.fillCount = 2;
  await submit();
  assert.equal(request[0], "fill_demo");
  assert.equal(request[1].count, 2);
  assert.equal(request[1].week, panel.s.start);
  console.log("OK: booking multiple periods uses the stock deduction action");
  request = null;
  panel.op = "delete_plan";
  panel.index = 1;
  await submit({ confirm: "Mein Plan" });
  assert.ok(!request && panel.err);
  await submit({ confirm: "Beispielplan" });
  assert.equal(request[0], "delete_plan");
  assert.equal(request[2], "demo");
  assert.equal(request[1].confirm, "Beispielplan");
  panel.s.role = "read";
  request = null;
  await submit({ confirm: "Beispielplan" });
  assert.ok(!request);
  console.log("OK: wrong and correct confirmation, archived target, read only");
})().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
