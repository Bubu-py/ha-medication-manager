import { LitElement, html, nothing, keyed } from "./lit-runtime.js";
import { styles } from "./styles";
type Dict = Record<string, any>;
type Row = Dict & {
  name: string;
  qty: number;
  count: number | null;
  slots: number[][] | null;
  upcoming: number[][] | null;
};
type Plan = Dict & {
  rows: Row[];
  options: Dict;
  entries: Dict[];
  periods: Dict[];
  users: Dict[];
  plans: Dict[];
  targets: string[];
};
type HA = {
  language: string;
  user: { id: string };
  callWS: (msg: Dict) => Promise<any>;
};
type Language = "de" | "en";
type Preference = Language | "auto";
const languageKey = (h?: HA) => "medication_manager.language." + (h?.user?.id ?? "");
const preferences = new Map<string, Preference>();
const preference = (h?: HA): Preference => {
  const key = languageKey(h);
  if (!preferences.has(key)) {
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(key);
    } catch {
      // Storage can be disabled in embedded browsers.
    }
    preferences.set(key, saved === "de" || saved === "en" ? saved : "auto");
  }
  return preferences.get(key)!;
};
const language = (h?: HA): Language => {
  const selected = preference(h);
  if (selected !== "auto") return selected;
  return /^de(?:[-_]|$)/i.test(h?.language ?? "") ? "de" : "en";
};
const shift = (day: string, n: number) =>
  new Date(Date.parse(day) + n * 86400000).toISOString().slice(0, 10);
const call = (h: HA, action = "read", plan = "", data: Dict = {}) =>
  h.callWS({
    type: "medication_manager/plans", action, plan,
    data: { ...data, ui_language: language(h) },
  });
const photo = async (file: File) => {
  if (file.size > 5000000) throw Error("Max. 5 MB");
  const bitmap = await createImageBitmap(file);
  const c = document.createElement("canvas");
  c.width = c.height = 144;
  const n = Math.min(bitmap.width, bitmap.height);
  c.getContext("2d")!.drawImage(
    bitmap,
    (bitmap.width - n) / 2,
    (bitmap.height - n) / 2,
    n,
    n,
    0,
    0,
    144,
    144,
  );
  bitmap.close();
  return c.toDataURL("image/jpeg", 0.78);
};

const paths = {
  gear: "M3 6h7m4 0h7M3 18h3m4 0h11M3 12h12m4 0h2M14 6a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM19 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM10 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  bell: "M4 17h16l-2-3V9a6 6 0 0 0-12 0v5ZM10 20q2 3 4 0",
  calendar:
    "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM7 3v4m10-4v4M3 10h18m-14 5h3m4 0h3",
  tick: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM7.5 12l3 3 6-6",
  plus: "M12 4v16M4 12h16",
  menu: "M3 6h18M3 12h18M3 18h18",
  pill: "M20 4a5.6 5.6 0 0 0-8 0l-8 8a5.66 5.66 0 0 0 8 8l8-8a5.6 5.6 0 0 0 0-8ZM8 8l8 8",
  cart: "M3 9h18l-2 10q-.2 1-2 1H7q-2 0-2-1L3 9ZM2 9h20M6 9l4-6m8 6-4-6m-5 10v3m6-3v3",
  list: "M4 3h16q1 0 1 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 1-2ZM6 8l1.5 1.5L10 7m3 1h5M6 15l1.5 1.5L10 14m3 1h5",
  history: "M3 11a9 9 0 1 1 2 7M3 4v7h6m3-4v5l4 2",
  edit: "M4 16 16 4q2-2 4 0t0 4L8 20l-5 1ZM14 6l4 4",
  reset: "M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6",
};
const icon = (name: keyof typeof paths) =>
  html`<svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    stroke="currentColor"
    fill="none"
    stroke-width="1.9"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path d=${paths[name]} />
  </svg>`;
class Panel extends LitElement {
  static styles = styles;
  static properties = {
    hass: { attribute: false },
    narrow: { type: Boolean },
    s: { state: true },
    page: { state: true },
    op: { state: true },
    busy: { state: true },
    err: { state: true },
    notice: { state: true },
    filter: { state: true },
    mode: { state: true },
    row: { state: true },
    period: { state: true },
    fillCount: { state: true },
    fillIndex: { state: true },
    draft: { state: true },
    addNote: { state: true },
    prn: { state: true },
    feedback: { state: true },
  };
  hass?: HA;
  narrow = false;
  s?: Plan;
  page = 0;
  op = "";
  busy = false;
  err = "";
  notice = "";
  feedback = "";
  filter = "";
  mode = "";
  row?: Row;
  period = 0;
  fillCount = 1;
  fillIndex = 0;
  draft: { date: string; name: string; slot: number; amount: string; max: number }[] = [];
  addNote = false;
  prn = false;
  index = 0;
  timer = 0;
  get t() {
    return (de: string, en: string) =>
      language(this.hass) === "en" ? en : de;
  }
  languagePicker() {
    const t = this.t;
    const current = preference(this.hass);
    return html`<label class="languagePicker">
      ${t("Anzeigesprache", "Display language")}
      <select @change=${(event: Event) => {
        const value = (event.target as HTMLSelectElement).value as Preference;
        const key = languageKey(this.hass);
        preferences.set(key, value);
        try {
          if (value === "auto") window.localStorage.removeItem(key);
          else window.localStorage.setItem(key, value);
        } catch {
          // Keep the in-memory preference for the current session.
        }
        this.err = this.notice = this.feedback = "";
        this.requestUpdate();
        window.dispatchEvent(new Event("medication-manager-language"));
      }}>
        <option value="auto" .selected=${current === "auto"}>${t("Wie Home Assistant", "Match Home Assistant")}</option>
        <option value="de" .selected=${current === "de"}>Deutsch</option>
        <option value="en" .selected=${current === "en"}>English</option>
      </select>
    </label>`;
  }
  get days() {
    return this.t("Mo Di Mi Do Fr Sa So", "Mon Tue Wed Thu Fri Sat Sun").split(
      " ",
    );
  }
  get times() {
    return this.t(
      "Morgens Mittags Abends Nachts",
      "Morning Noon Evening Night",
    ).split(" ");
  }
  get admin() {
    return this.s?.role === "admin";
  }
  get write() {
    return this.admin || this.s?.role === "edit";
  }
  get dlg() {
    return this.renderRoot.querySelector("dialog")!;
  }
  date(v: string, long = false) {
    return v
      ? new Date(v + "T12:00:00").toLocaleDateString(
          this.t("de-DE", "en-GB"),
          long
            ? {
                weekday: "short",
                day: "numeric",
                month: "long",
                year: "numeric",
              }
            : { day: "2-digit", month: "2-digit" },
        )
      : "–";
  }
  num(n: number) {
    return n.toLocaleString(this.t("de-DE", "en-GB"));
  }
  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has("err") && this.err && this.op)
      this.dlg.querySelector('[role="alert"]')?.scrollIntoView({ block: "center" });
    if (changed.has("hass") && this.hass && !this.s && !this.busy && !this.err)
      void this.load();
  }
  connectedCallback() {
    super.connectedCallback();
    this.timer = window.setInterval(() => {
      if (!document.hidden && !this.op && !this.busy && this.hass && this.s)
        void this.load(this.s.id, true);
    }, 45000);
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    super.disconnectedCallback();
  }
  async load(id = "", refresh = false) {
    if (this.busy || !this.hass) return;
    this.busy = true;
    if (!refresh) this.err = this.notice = this.filter = "";
    try {
      const s = await call(this.hass, "read", id);
      if (!this.op || this.s?.role !== s.role || id !== s.id) {
        if (this.op) this.close();
        this.s = s;
      }
      if (!refresh) this.nav(0);
    } catch {
      this.err = this.t("Laden fehlgeschlagen.", "Could not load plans.");
      this.s = undefined;
    } finally {
      this.busy = false;
    }
  }
  nav(i: number) {
    this.page = i;
    this.filter = this.notice = "";
    this.scrollTop = 0;
  }
  close() {
    this.dlg.close();
    this.op = this.err = this.feedback = "";
  }
  async open(op: string, r?: Row, index = 0) {
    if (this.busy) return;
    this.err = this.feedback = this.notice = "";
    this.row = r ?? (op === "deliver_demo" ? this.s?.rows[0] : undefined);
    this.op = op;
    this.period = 0;
    this.fillCount = 1;
    this.fillIndex = 0;
    this.draft = [];
    this.addNote = false;
    this.index = index;
    this.mode = "blank";
    this.prn = r?.slots === null;
    await this.updateComplete;
    if (!this.dlg.open) this.dlg.showModal();
    this.dlg.scrollTop = 0;
    this.rotationInfo();
  }
  historyTitle(title: string) {
    if (this.t("de", "en") === "de") return title;
    const terms: Dict = {
      Geändert: "Updated",
      Angelegt: "Created",
      Gelöscht: "Deleted",
      Lieferung: "Delivery",
      Geliefert: "Delivered",
      Bestellt: "Ordered",
      Teillieferung: "Partial delivery",
      Entnahme: "Withdrawal",
      Korrektur: "Adjustment",
      "Hinweis erledigt": "Issue closed",
      Unvollständig: "Incomplete",
      Nachgelegt: "Replenished",
      "Packung entfernt": "Lot removed",
      Pause: "Paused",
      "Pause beendet": "Pause removed",
      "Import übernommen": "Import accepted",
      "Bestellung storniert": "Order cancelled",
      "Befülltermin geändert": "Fill date updated",
    };
    if (/^Box [0-9]+ · übernommen$/.test(title))
      return title.replace("übernommen", "imported");
    const [first, ...rest] = title.split(" · ");
    return [
      (Object.hasOwn(terms, first) ? terms[first] : undefined) ??
        first
          .replace("übernommen", "recorded without deduction")
          .replace("teilweise gebucht", "partially booked")
          .replace("befüllt", "filled"),
      ...rest,
    ].join(" · ");
  }
  historyNote(entry: Dict) {
    return this.t(entry.note, entry.note_en ?? entry.note);
  }
  get tabs() {
    const t = this.t;
    return [
      t("Übersicht", "Overview"),
      t("Medikamente", "Medication"),
      t("Vorrat", "Stock"),
      t("Verlauf", "History"),
      t("Einstellungen", "Settings"),
    ];
  }
  units(amount: number, short = false) {
    return this.num(amount) + " " + this.t(short ? "Stk." : "Stück", amount === 1 ? "unit" : "units");
  }
  stock(r: Row) {
    const t = this.t;
    return r.unset
      ? (r.qty ? "+" + this.num(r.qty) + " · " : "") +
          t("Bestand offen", "Stock unknown")
      : this.units(r.qty);
  }
  status(r: Row) {
    const t = this.t;
    return r.review
      ? t("Entwurf", "Draft")
      : r.paused
        ? t("Pausiert", "Paused")
        : r.order
          ? r.late
            ? t("Überfällig", "Overdue")
            : t("Bestellt", "Ordered")
          : r.unset
            ? t("Offen", "Unknown")
            : r.count === null
              ? t("Bei Bedarf", "As needed")
              : r.count +
                " " +
                (r.count === 1
                  ? t("Befüllung", "fill")
                  : t("Befüllungen", "fills"));
  }
  item(r: Row, edit = false) {
    return html`<button
      class="row item"
      @click=${() => this.open(edit && this.write ? "save_demo" : "details", r)}
    >
      <span class="med"
        ><i>${icon("pill")}</i
        ><span
          ><strong>${r.name}</strong
          ><small
            >${[r.strength, edit ? r.ingredient : this.stock(r)].filter(Boolean).join(" · ")}</small
          ></span
        ></span
      >
      <span
        class=${"amount " + (r.late || r.count === 0 ? "low" : r.review || r.deadline || r.expiry.length ? "mid" : r.count === null ? "variable" : "")}
        >${this.status(r)}</span
      >
      ${edit && this.write ? icon("edit") : nothing}
    </button>`;
  }
  boxTile(s: Plan, p: Dict, index: number) {
    const t = this.t,
      next = p.start === s.start,
      gaps = s.gaps.filter((g: Dict) => g.start === p.start && g.box === p.box);
    const columns = Array.from({ length: s.duration }, (_, i) =>
      shift(p.start, i),
    );
    return html`<button
      class=${"boxTile " + (gaps.length ? "partial" : next ? "next" : p.booked ? "done" : "prior")}
      aria-label=${"Box " + p.box + " " + t("bearbeiten", "details")}
      @click=${() => this.open("gap", undefined, index)}
    >
      <h3 class="between">
        Box ${p.box} ${icon(this.write ? "edit" : "list")}
      </h3>
      <div class="period">${this.date(p.start)} – ${this.date(p.end)}</div>
      <div class="case">
        ${columns.map((d, i) => html`<span class=${gaps.some((g: Dict) => g.date === d) ? "miss" : ""}>${i < 7 ? this.days[(new Date(d).getUTCDay() + 6) % 7] : +d.slice(8)}</span>`)}
      </div>
      <div class="status">
        ${gaps.length ? t("Unvollständig", "Incomplete") : p.start <= s.today && s.today <= p.end && !next ? t("Aktueller Zeitraum", "Current period") : p.booked ? t("Vorbereitet", "Prepared") : next ? t("Zu befüllen", "To fill") : t("Status offen", "Unconfirmed")}
      </div>
    </button>`;
  }
  issue(g: Dict) {
    return [
      g.date
        ? this.date(g.date, true)
        : this.t("Gesamter Zeitraum", "Entire period"),
      g.name,
      this.times[g.slot],
      g.q ? this.units(g.q / 4) : "",
      g.note,
    ]
      .filter(Boolean)
      .join(" · ");
  }
  gapList(s: Plan, p?: Dict) {
    return s.gaps.map((g: Dict, i: number) =>
      p && (p.start !== g.start || p.box !== g.box)
        ? nothing
        : html`<button
            class="row item"
            type="button"
            ?disabled=${!!p && (this.draft.length > 0 || this.addNote)}
            @click=${() => this.open("resolve", undefined, i)}
          >
            <span
              ><strong
                >Box ${g.box} · ${this.date(g.start)} –
                ${this.date(g.end, true)}</strong
              ><small>${this.issue(g)}</small></span
            >›
          </button>`,
    );
  }
  gapForm(s: Plan) {
    const t = this.t,
      p = s.periods[this.index];
    const dates = Array.from({ length: s.duration }, (_, i) =>
      shift(p.start, i),
    );
    const week = Math.floor(this.period / 7);
    const date = dates[this.period];
    const weekday = (d: string) => (new Date(d).getUTCDay() + 6) % 7;
    const pickDay = (day: number) => {
      this.period = day;
      this.dlg.scrollTop = 0;
    };
    const saved: Dict[] = s.gaps.filter(
      (g: Dict) => g.start === p.start && g.box === p.box,
    );
    const doses = this.times
      .map((time, slot) => {
        const rows = s.rows.flatMap((r) => {
          if (
            r.review ||
            !r.slots ||
            (r.pause && r.pause[0] <= date && date <= r.pause[1])
          )
            return [];
          const name = r.name,
            planned = r.slots[weekday(date)][slot];
          if (!planned) return [];
          const matches = (g: Dict) =>
            g.date === date && g.name === name && g.slot === slot;
          const recorded = saved
            .filter(matches)
            .reduce((sum: number, g: Dict) => sum + g.q, 0);
          const remaining = planned - recorded;
          const item = this.draft.find(matches);
          const label = [name, r.strength].filter(Boolean).join(" ");
          const toggle = () => {
            this.err = "";
            this.draft = item
              ? this.draft.filter((g) => g !== item)
              : [
                  ...this.draft,
                  {
                    date,
                    name,
                    slot,
                    amount: this.num(remaining / 4),
                    max: remaining,
                  },
                ];
          };
          return [
            html`<div class="gapDose">
              <button
                type="button"
                class="gapPick"
                ?disabled=${remaining <= 0 || this.busy}
                aria-pressed=${!!item}
                aria-label=${[
                  time,
                  label,
                  item
                    ? t("Auswahl aufheben", "Undo selection")
                    : t("Fehlt", "Missing"),
                ].join(" · ")}
                @click=${toggle}
              >
                <span
                  ><strong>${label}</strong>
                  ${recorded
                    ? html`<small
                        >${this.num(recorded / 4)}
                        ${t(
                          "bereits als fehlend markiert",
                          "already marked missing",
                        )}</small
                      >`
                    : nothing}
                </span>
                <span>${this.units(planned / 4, true)}</span>
                <b aria-hidden="true"
                  >${item ? "+" : remaining <= 0 ? "!" : "−"}</b
                >
              </button>
              ${item
                ? html`<label class="gapAmount"
                    >${t("Fehlt", "Missing")} · ${t("max.", "max.")}
                    ${this.num(remaining / 4)}
                    <input
                      inputmode="decimal"
                      aria-label=${t("Fehlmenge", "Missing units") +
                      " · " +
                      label +
                      " · " +
                      time}
                      .value=${item.amount}
                      @input=${(e: Event) => {
                        item.amount = (e.target as HTMLInputElement).value;
                        this.err = "";
                      }}
                    />
                  </label>`
                : nothing}
            </div>`,
          ];
        });
        return { time, rows };
      })
      .filter((group) => group.rows.length);
    return html`<p>
        Box ${p.box} · ${this.date(p.start, true)} – ${this.date(p.end, true)}
      </p>
      ${this.write
        ? html`
            ${!p.booked && p.start < s.start && !this.draft.length && !this.addNote
              ? this.preparedButton(s, this.index) : nothing}
            <div class="gapCalendar">
              ${dates.length > 7
                ? html`<div class="gapWeeks">
                    ${Array.from(
                      { length: dates.length / 7 },
                      (_, w) =>
                        html` <button
                          type="button"
                          aria-pressed=${w === week}
                          @click=${() => pickDay(7 * w)}
                        >
                          ${t("Woche", "Week")} ${w + 1}
                          ${[...saved, ...this.draft].some(
                            (g) => Math.floor(dates.indexOf(g.date) / 7) === w,
                          )
                            ? " •"
                            : ""}
                        </button>`,
                    )}
                  </div>`
                : nothing}
              <div class="gapDays">
                ${dates.slice(week * 7, week * 7 + 7).map((d, i) => {
                  const count =
                    this.draft.filter((g) => g.date === d).length +
                    saved.filter((g: Dict) => g.date === d).length;
                  return html`<button
                    type="button"
                    aria-pressed=${d === date}
                    aria-label=${this.date(d, true) +
                    (count ? " · " + count + (count === 1 ? t(" Hinweis", " issue") : t(" Hinweise", " issues")) : "")}
                    @click=${() => pickDay(week * 7 + i)}
                  >
                    ${this.days[weekday(d)]}<small>${this.date(d)}</small>
                    ${count ? html`<b>${count}</b>` : nothing}
                  </button>`;
                })}
              </div>
            </div>
            <p class="sub">
              ${t(
                "Mit − die geplante Menge als fehlend markieren. Teilmengen kannst du direkt ändern. Mit + nimmst du die Auswahl zurück.",
                "Tap − to mark the scheduled quantity missing. Edit partial amounts directly. Tap + to undo.",
              )}
            </p>
            ${keyed(
              date,
              html`${doses.map(
                ({ time, rows }) =>
                  html`<h3 class="gapTime">${time}</h3>
                    ${rows}`,
              )}`,
            )}
            ${!doses.length
              ? html`<p>
                  ${t(
                    "Für diesen Tag sind keine festen Mengen eingeplant.",
                    "No fixed quantities scheduled for this day.",
                  )}
                </p>`
              : nothing}
            <p class="sub">
              ${p.start === s.start
                ? t(
                    "Die markierten Mengen werden beim Befüllen ausgelassen. Der Wochenplan bleibt gleich.",
                    "Marked amounts are skipped at fill time. The weekly schedule stays the same.",
                  )
                : t(
                    "Die Auswahl folgt dem aktuellen Plan. Frühere Buchungen bleiben unverändert.",
                    "Based on the current schedule. Previous bookings stay unchanged.",
                  )}
            </p>
            <label class="inline"
              ><input
                type="checkbox"
                .checked=${this.addNote}
                @change=${(e: Event) =>
                  (this.addNote = (e.target as HTMLInputElement).checked)}
              />
              ${t(
                "Hinweis ohne Fehlmenge hinzufügen",
                "Add a note without a quantity",
              )}
            </label>
            ${this.addNote
              ? html`
                  ${this.select(
                    t("Zeitraum", "Period"),
                    "date",
                    [
                      ["", t("Gesamte Box", "Entire box")],
                      ...dates.map((d) => [d, this.date(d, true)]),
                    ],
                    "",
                  )}
                  <div class="fields">
                    ${this.select(
                      t("Präparat", "Item"),
                      "name",
                      [
                        ["", t("Allgemein", "General")],
                        ...s.rows.map((r) => [r.name, r.name]),
                      ],
                      "",
                    )}
                    ${this.select(
                      t("Tageszeit", "Time"),
                      "slot",
                      [[-1, "–"], ...this.times.map((v, i) => [i, v])],
                      -1,
                    )}
                  </div>
                  ${this.field(
                    t("Notiz (optional)", "Note (optional)"),
                    "note",
                    "",
                    "text",
                    false,
                    200,
                  )}
                `
              : nothing}
          `
        : nothing}
      ${saved.length
        ? html`<h3>${t("Offene Hinweise", "Open issues")}</h3>
            ${this.gapList(s, p)}`
        : nothing}
      ${!this.write && !saved.length
        ? html`<p>${t("Keine offenen Hinweise.", "No open issues.")}</p>`
        : nothing}`;
  }

  overview(s: Plan) {
    const t = this.t;
    const need = s.rows.filter((r) => r.deadline && !r.order);
    const orders = s.rows.filter((r) => r.order);
    const reviews = s.rows.filter((r) => r.months);
    const exp = s.rows.filter((r) => r.expiry.length);
    const stat = (n: number, label: string, i: number) =>
      html`<button class="stat" @click=${() => this.nav(i)}>
        <b>${n}</b>${label}
      </button>`;
    const group = (
      title: string,
      rows: Row[],
      info: (r: Row) => string,
      warn = true,
    ) =>
      rows.length
        ? html`<section class=${warn ? "warn" : "stock"}>
            <h2>${title}</h2>
            ${rows.map((r) => html`<button class="row item" @click=${() => this.open("details", r)}><strong>${r.name}</strong><span class=${r.late ? "danger" : "amber"}>${info(r)}</span></button>`)}
          </section>`
        : nothing;
    return html`<div class="stats">
        ${stat(s.rows.length, t("Präparate", "Items"), 1)}${stat(need.length, t("Nachbestellen", "Reorder"), 2)}${stat(orders.length, t("Bestellt", "Ordered"), 2)}${stat(s.missing.length, t("Zu prüfen", "Check"), 2)}
      </div>
      <div class="layout">
        <div>
          <div class="topline">
            <button
              class="datebutton"
              @click=${() => this.write && this.open("rotation")}
            >
              ${icon("calendar")}<span
                ><small>${s.sunday < s.today ? t("Offene Befüllung", "Pending fill") : t("Nächste Befüllung", "Next fill")}</small
                >${this.date(s.sunday, true)}</span
              >${this.write ? icon("edit") : nothing}
            </button>
          </div>
          ${s.rotation_conflict ? html`<p class="error" role="alert">${t(
            "Dieser Zeitraum oder eine spätere Box ist schon vorbereitet. Wähle unter „Boxen und Befülltag“ den ersten noch offenen Zeitraum.",
            "This period or a later box is already prepared. Select the first open period under “Boxes and fill day”.",
          )}</p>` : nothing}
          ${s.in_use ? html`<p class="sub currentPeriod">${t("Aktueller Zeitraum", "Current period")} · Box ${s.in_use.box} ${t("bis", "through")} ${this.date(s.in_use.end)}</p>` : nothing}
          <div class="boxes">
            ${s.periods.map((p, i) => this.boxTile(s, p, i))}
          </div>
          ${
            s.gaps.length
              ? html`<section class="warn issue">
                  <h2>${t("Unvollständige Boxen", "Incomplete boxes")}</h2>
                  ${this.gapList(s)}
                </section>`
              : nothing
          }
          <button
            class="primary"
            ?disabled=${s.rotation_conflict || !s.rows.some((r) => r.slots)}
            @click=${() => this.open("fill_demo")}
          >
            ${icon("list")} ${t("Boxen vorbereiten", "Prepare boxes")}
          </button>
          ${this.write && s.rows.some((r) => r.slots) && s.sunday <= s.today
            ? this.preparedButton(s) : nothing}
          ${group(t("Nachbestellen", "Reorder"), need, (r) => t("Befüllung ", "Fill on ") + this.date(r.deadline))}
          ${group(t("Offene Bestellungen", "Pending orders"), orders, (r) => this.num(r.order.q / 4) + " · " + (r.late ? t("Fällig ", "Due ") : "") + this.date(r.order.due), false)}
          ${group(t("Verfallsdatum prüfen", "Check expiry"), exp, (r) => this.date(r.expiry.map((l: Dict) => l.end).sort()[0], true))}
          ${group(t("Überprüfung", "Review"), reviews, (r) => (r.due ? this.date(r.due, true) : t("Start offen", "Start missing")), false)}
        </div>
        <div>
          <section class="stock">
            <div class="between">
              <h2>${t("Vorrat außerhalb der Boxen", "Stock outside boxes")}</h2>
              <button class="chip" @click=${() => this.nav(2)}>
                ${t("Alle", "All")} ›
              </button>
            </div>
            ${s.rows.slice(0, 6).map((r) => this.item(r))}
            ${s.rows.length ? nothing : html`<p class="empty">${t("Noch keine Präparate.", "No items yet.")}</p>`}
          </section>
          ${this.write ? html`<button class="outline" @click=${() => this.open(s.rows.length ? "deliver_demo" : "save_demo")}>${icon("plus")} ${s.rows.length ? t("Lieferung eintragen", "Record delivery") : t("Präparat hinzufügen", "Add item")}</button>` : nothing}
          <button class="outline" @click=${() => this.open("overview")}>
            ${t("Medikamentenplan ansehen", "View schedule")}
          </button>
          ${
            s.entries.length
              ? html`<button class="recent" @click=${() => this.nav(3)}>
                  ${icon("history")}<span
                    ><small>${t("Letzte Änderung", "Last change")}</small
                    >${this.historyTitle(s.entries[0].title)}</span
                  >
                </button>`
              : nothing
          }
        </div>
      </div>`;
  }
  preparedButton(s: Plan, index = s.periods.length - 1) {
    if (s.rotation_conflict || s.periods[index].booked) return nothing;
    const box = s.periods[index].box;
    return html`<button type="button" class="flat prepared" @click=${() => this.open("prepared", undefined, index)}>
      ${this.t(`Box ${box} schon abgezogen? Ohne Abzug übernehmen`, `Box ${box} already deducted? Record without deduction`)}
    </button>`;
  }
  list(s: Plan, edit: boolean) {
    const t = this.t;
    const rows = s.rows.filter((r) =>
      (r.name + " " + r.ingredient)
        .toLowerCase()
        .includes(this.filter.toLowerCase()),
    );
    if (edit || s.options.sort === "name")
      rows.sort((a, b) => a.name.localeCompare(b.name, language(this.hass)));
    return html`<section class="stock">
      <div class="between">
        <h2>${this.tabs[this.page]}</h2>
        ${this.write ? html`<button class="chip" ?disabled=${!edit && !s.rows.length} @click=${() => this.open(edit ? "save_demo" : "deliver_demo")}>${icon("plus")} ${edit ? t("Neu", "Add") : t("Lieferung", "Delivery")}</button>` : nothing}
      </div>
      <input
        type="search"
        placeholder=${t("Name oder Wirkstoff suchen", "Search name or ingredient")}
        .value=${this.filter}
        @input=${(e: any) => (this.filter = e.target.value)}
      />
      ${rows.map((r) => this.item(r, edit))}
      ${rows.length ? nothing : html`<p class="empty">${t("Keine Einträge", "No items")}</p>`}
    </section>`;
  }
  settings(s: Plan) {
    const t = this.t,
      o = s.options;
    const link = (op: string, title: string, hint: string) =>
      html`<button
        class=${op === "delete_plan" ? "row item danger" : "row item"}
        @click=${() => this.open(op, undefined,
          op === "delete_plan" ? s.plans.findIndex((p) => p.id === s.id) : 0)}
      >
        <span><strong>${title}</strong><small>${hint}</small></span
        >›
      </button>`;
    return html`<section class="stock">
        <h2>${t("Plan verwalten", "Manage plan")}</h2>
        ${this.languagePicker()}
        ${this.admin ? link("settings", t("Person und Plan", "Person and plan"), o.person || o.name) : nothing}
        ${this.write ? link("rotation", t("Boxen und Befülltag", "Boxes and fill day"), s.boxes + " × " + s.duration + t(" Tage", " days") + " · " + this.date(s.sunday, true)) : nothing}
        ${
          this.admin
            ? html`${link("notify", t("Benachrichtigungen", "Notifications"), o.target === "off" ? t("Aus", "Off") : o.time + " · " + (1 + o.others.length) + t(" Ziele", " targets"))}
              ${link("access", t("Zugriff und Sensoren", "Access and sensors"), t("Freigaben für Home Assistant", "Home Assistant permissions"))}
              ${link("export", t("Backup exportieren", "Export backup"), t("Plan, Bestand und Verlauf als JSON", "Schedule, inventory and history as JSON"))}
              ${link("create", t("Neuer Plan oder Wiederherstellung", "New plan or restore"), t("Leer, Beispieldaten, Import oder Backup", "Empty, examples, import or backup"))}
              ${link("archive", t("Plan archivieren", "Archive plan"), t("Freigaben und Erinnerungen deaktivieren", "Disable sharing and reminders"))}
              ${link("delete_plan", t("Plan löschen", "Delete plan"), t("Plan, Bestand und Verlauf endgültig entfernen", "Permanently remove plan, stock and history"))}`
            : nothing
        }
      </section>
      ${
        this.admin
          ? html`<section class="stock">
              <h2>${t("Alle Pläne", "All plans")}</h2>
              ${this.directory(s)}
            </section>`
          : nothing
      }`;
  }
  directory(s: Plan) {
    const t = this.t;
    return s.plans.map(
      (p, i) =>
        html`<div class="row planRow">
          <span
            >${p.name}<small
              >${p.count} ${t("Präparate", "items")}
              ${p.archived ? t("· Archiv", "· Archived") : p.id === s.default ? t("· Startplan", "· Default") : ""}</small
            ></span
          >
          <button
            class="chip"
            ?disabled=${this.busy || p.id === s.id}
            @click=${() => (p.archived ? this.run("restore", {}, p.id) : this.load(p.id))}
          >
            ${p.archived ? t("Wiederherstellen", "Restore") : t("Öffnen", "Open")}
          </button>
          ${p.archived ? html`<button class="chip danger" ?disabled=${this.busy}
            @click=${() => this.open("delete_plan", undefined, i)}>${t("Löschen", "Delete")}</button>` : nothing}
        </div>`,
    );
  }

  field(
    label: string,
    name: string,
    value: any = "",
    type = "text",
    required = false,
    limit = 60,
  ) {
    return html`<label
      >${label}<input
        name=${name}
        .value=${String(value ?? "")}
        type=${type}
        ?required=${required}
        maxlength=${limit}
    /></label>`;
  }
  check(label: string, name: string, value = false) {
    return html`<label class="inline"
      ><input name=${name} type="checkbox" .checked=${value} />${label}</label
    >`;
  }
  select(label: string, name: string, options: any[][], value: any) {
    return html`<label
      >${label}<select name=${name}>
        ${options.map(([k, v]) => html`<option value=${k} .selected=${k === value}>${v}</option>`)}
      </select></label
    >`;
  }
  adminForm(s: Plan) {
    const t = this.t,
      o = s.options,
      f = this.field,
      c = this.check;
    switch (this.op) {
      case "create":
        return html`${f(t("Planname", "Plan name"), "name", "", "text", true, 50)}
          <label
            >${t("Vorlage", "Source")}<select
              name="mode"
              @change=${(e: any) => (this.mode = e.target.value)}
            >
              <option value="blank">${t("Leerer Plan", "Empty plan")}</option>
              <option value="example">
                ${t("Beispieldaten", "Example data")}
              </option>
              <option value="import">
                ${t("JSON-Import", "Import schedule")}
              </option>
              <option value="backup">
                ${t("Backup wiederherstellen", "Restore backup")}
              </option>
            </select></label
          >
          ${
            ["import", "backup"].includes(this.mode)
              ? html`<input type="file" name="file" accept=".json" required />
                  <p>
                    ${t("Erstellt einen neuen Plan. Zugriffe, Sensoren und Benachrichtigungen bleiben aus.", "Creates a separate plan. Sharing, sensors and notifications stay off.")}
                  </p>`
              : nothing
          }`;
      case "settings":
        return html`${f(t("Planname", "Plan name"), "name", o.name, "text", true, 50)}
          ${f(t("Person", "Person"), "person", o.person)}
          <label
            >${t("Profilbild", "Photo")}<input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              name="image"
          /></label>
          ${o.photo ? c(t("Profilbild entfernen", "Remove photo"), "remove") : nothing}
          ${c(t("Beim Start öffnen", "Open by default"), "default", s.id === s.default)}
          ${this.select(
            t("Sortierung", "Sort"),
            "sort",
            [
              ["stock", t("Reichweite", "Coverage")],
              ["name", "Name"],
            ],
            o.sort,
          )}
          ${f(t("Bestellvorlauf für neue Präparate in Tagen", "Default reorder lead in days"), "lead", o.lead, "number", true)}`;
      case "rotation":
        return html`<div class="fields">
            ${this.select(
              t("Anzahl Boxen", "Boxes"),
              "boxes",
              Array.from({ length: 6 }, (_, i) => [i + 1, i + 1]),
              s.boxes,
            )}
            ${this.select(
              t("Wochen je Box", "Weeks per box"),
              "weeks",
              [1, 2, 3, 4].map((n) => [n, n]),
              s.duration / 7,
            )}
          </div>
          ${f(t("Welche Box befüllst du als Nächstes?", "Which box will you fill next?"), "box", s.box, "number", true)}
          ${f(t("Nächster Befülltag", "Next fill day"), "date", s.sunday, "date", true)}
          <p>
            ${t("Wähle die Box, die du am Befülltag neu bestückst. Das Speichern der Termine ändert keinen Bestand und bestätigt keine Befüllung.", "Choose the box you will refill on the preparation date. Saving these dates does not change stock or confirm a fill.")}
          </p>
          <p class="blue" id="rotationPreview"></p>`;
      case "access":
        return html`<p>
            ${t("Administratoren sehen alle Pläne. Bearbeiter können auch Präparate löschen und Buchungen zurücknehmen.", "Admins see all plans. Editors can also delete items and undo bookings.")}
          </p>
          ${s.users.map((u) =>
            this.select(
              u.name,
              "role" + u.id,
              [
                ["", t("Kein Zugriff", "No access")],
                ["read", t("Lesen", "View")],
                ["edit", t("Bearbeiten", "Edit")],
              ],
              o.access[u.id] || "",
            ),
          )}
          ${c(t("HA-Sensoren und Ereignisse aktivieren", "Enable HA sensors and events"), "sensors", o.sensors)}
          <p class="sub">
            ${t("HA kann Werte außerhalb dieser Freigaben anzeigen und im Verlauf speichern. Keine Namen oder Dosierungen. Beim Abschalten bleibt der bisherige HA-Verlauf erhalten.", "HA can expose these values outside plan permissions and keep history after disabling. Names and doses are omitted.")}
          </p>
          <p>${t("Plan-ID", "Plan ID")} · ${s.id}</p>
          ${o.sensors ? s.rows.map((r) => html`<small class="row">${r.name} · ${r.uid.slice(0, 8)}</small>`) : nothing}`;
      case "notify":
        return html`<p>
            ${t("Eine Sammelmeldung pro Tag und Ziel, sobald eine Aufgabe offen ist. Kein Ziel bedeutet aus.", "One summary per day and destination if tasks are due. Leave all unchecked to disable.")}
          </p>
          ${[
            ...new Set([
              ...s.targets,
              ...[o.target, ...o.others].filter((x) => x !== "off"),
            ]),
          ].map(
            (k) =>
              html`<div class="between">
                ${c(k === "ha" ? t("Home Assistant · Glocke", "Home Assistant · bell") : k.replace("mobile_app_", "").replaceAll("_", " "), "channel_" + k, [o.target, ...o.others].includes(k))}
                <button
                  type="button"
                  class="chip"
                  ?disabled=${this.busy || !s.targets.includes(k)}
                  @click=${() => this.test(k)}
                >
                  Test
                </button>
              </div>`,
          )}
          <small class="sub"
            >${t("Die Glocke kann für andere HA-Benutzer sichtbar sein.", "The bell may be visible to other HA users.")}</small
          >
          ${this.feedback ? html`<p class="notice">${this.feedback}</p>` : nothing}
          <div class="fields">
            ${f(t("Täglich ab", "Daily from"), "time", o.time, "time", true)}
            ${this.select(
              t("Meldungssprache", "Notification language"),
              "language",
              [
                ["de", "Deutsch"],
                ["en", "English"],
              ],
              o.language,
            )}
          </div>
          ${c(t("Nachbestellen, Liefertermine und Verfall", "Reorders, deliveries and expiry"), "refill", o.refill)}
          ${c(t("Prüftermine", "Reviews"), "appointments", o.appointments)}
          ${c(t("Fällige und unvollständige Boxen", "Due and incomplete boxes"), "boxes", o.boxes)}`;
      case "export":
        return html`<p>
          ${t("Diese JSON-Datei enthält private Daten einschließlich Profilbild und Verlauf im Klartext. Bitte geschützt ablegen.", "This JSON file contains private data including photo and history in plain text. Keep it private.")}
        </p>`;
      case "delete_plan": {
        const plan = s.plans[this.index];
        return html`<p><strong>${plan.name}</strong> · ${plan.count} ${t("Präparate", "items")}</p>
          <p>${t("Der Plan wird mit Bestand, Verlauf, Freigaben und Erinnerungen dauerhaft gelöscht. Das lässt sich nicht rückgängig machen. Exporte, Backups und HA-Verlaufsdaten bleiben erhalten.", "Permanently deletes this plan, inventory, history, sharing and reminders. This cannot be undone. Exports, backups and HA history are retained.")}</p>
          ${f(t("Zur Bestätigung den Plannamen eingeben", "Type the plan name to confirm"), "confirm", "", "text", true, 50)}`;
      }
      case "archive":
        return html`<p>
          ${o.name} ·
          ${t("Bestände und Verlauf bleiben gespeichert. Freigaben, Sensoren und Erinnerungen werden deaktiviert.", "Stock and history are retained. Sharing, sensors and reminders are disabled.")}
        </p>`;
    }
    return nothing;
  }
  editorKeydown(event: KeyboardEvent) {
    if (this.op !== "save_demo" || event.key !== "Tab" || event.ctrlKey ||
        event.altKey || event.metaKey || event.defaultPrevented) return;
    // Keep Tab inside the modal's focus order, away from HA's page shortcuts.
    event.stopPropagation();
    const field = event.target as HTMLInputElement;
    const grid = field.closest(".dose");
    if (!grid) return;
    const fields = Array.from(grid.querySelectorAll("input"));
    const next = fields[fields.indexOf(field) + (event.shiftKey ? -1 : 1)];
    if (!next) return; // Let the browser leave the grid in either direction.
    event.preventDefault();
    next.focus();
  }
  private zeroAfterCaret?: HTMLInputElement;
  beforeDoseInput(event: InputEvent) {
    const field = event.currentTarget as HTMLInputElement;
    // Safari can put the caret before the zero even after select() on focus.
    this.zeroAfterCaret = field.value === "0" && field.selectionEnd === 0 &&
      event.inputType.startsWith("insert") ? field : undefined;
  }
  normalizeDose(event: InputEvent) {
    const field = event.currentTarget as HTMLInputElement;
    const replaceZero = this.zeroAfterCaret === field;
    this.zeroAfterCaret = undefined;
    if (event.isComposing) return;
    const raw = replaceZero && field.value.length > 1 && field.value.endsWith("0")
      ? field.value.slice(0, -1) : field.value;
    const value = raw.replace(/^0+(?=\d)/, "").replace(/^[.,]/, "0$&");
    if (value === field.value) return;
    const caret = Math.max(0, (field.selectionStart ?? raw.length) + value.length - raw.length);
    field.value = value;
    field.setSelectionRange(caret, caret);
  }
  editor(s: Plan, r?: Row) {
    const t = this.t,
      f = this.field,
      c = this.check;
    return html`<div class="fields">
        ${f("Name", "name", r?.name, "text", true)}
        ${f(t("Wirkstoff", "Ingredient"), "ingredient", r?.ingredient, "text", false, 80)}
        ${f(t("Stärke", "Strength"), "strength", r?.strength, "text", false, 30)}
        ${f(t("Form", "Form"), "form", r?.form ?? t("Tablette", "Tablet"), "text", true, 30)}
        ${f(t("Stück je Packung", "Pack size"), "pack", r?.pack, "number")}
        ${f(t("Vorlauf in Tagen", "Lead days"), "lead", r?.lead ?? s.options.lead, "number", true)}
      </div>
      ${!r || r.unset ? html`${f(t("Gesamtbestand inkl. Lieferungen (optional)", "Total stock including deliveries (optional)"), "amount")}${r?.qty ? html`<p>${this.stock(r)}</p>` : nothing}` : html`<p>${this.stock(r)}</p>`}
      <label class="inline"
        ><input
          type="checkbox"
          .checked=${this.prn}
          @change=${(e: any) => (this.prn = e.target.checked)}
        />${t("Nur bei Bedarf", "As needed only")}</label
      >
      <div ?hidden=${this.prn}>
        <div class="dose">
          <span></span>${this.times.map((v) => html`<span>${v}</span>`)}
          ${this.days.map((d, i) => html`<b>${d}</b>${this.times.map((time, j) => html`
            <input
              inputmode="decimal"
              aria-label=${d + " " + time}
              name=${"d" + i + j}
              .value=${this.num((r?.slots?.[i][j] ?? 0) / 4)}
              @focus=${(e: FocusEvent) => (e.currentTarget as HTMLInputElement).select()}
              @beforeinput=${this.beforeDoseInput}
              @input=${this.normalizeDose}
            />`)}`)}
        </div>
        <button
          type="button"
          class="outline"
          @click=${() => {
            const fields =
              this.dlg.querySelectorAll<HTMLInputElement>(".dose input");
            fields.forEach((v, i) => (v.value = fields[i % 4].value));
          }}
        >
          ${t("Montag auf alle Tage übertragen", "Copy Monday to all days")}
        </button>
        ${c(t("Zusätzlich bei Bedarf", "Also as needed"), "extra", !!r?.extra)}
      </div>
      <details>
        <summary>${t("Hinweise und Prüftermin", "Notes and review")}</summary>
        ${f(t("Hinweise", "Notes"), "note", r?.note, "text", false, 400)}
        <div class="fields">
          ${f(t("Startdatum", "Start date"), "since", r?.since, "date")}${f(t("Prüfung nach Monaten", "Review after months"), "months", r?.months, "number")}
        </div>
      </details>
      ${r ? html`<button class="flat danger" type="button" @click=${() => this.open("delete_demo", r)}>${t("Präparat löschen", "Delete item")}</button>` : nothing}`;
  }
  details(r: Row) {
    const t = this.t;
    const btn = (op: string, label: string) =>
      this.write
        ? html`<button
            class="outline"
            type="button"
            @click=${() => this.open(op, r)}
          >
            ${label}
          </button>`
        : nothing;
    return html`<p>
        ${[r.ingredient, r.strength, r.form].filter(Boolean).join(" · ")}
      </p>
      <div class="balance between">
        <b>${this.stock(r)}</b><span>${this.status(r)}</span>
      </div>
      <p>${r.note}</p>
      ${r.short_fill ? html`<p class="sub">
        ${t("Erste Befüllung mit zu wenig Vorrat", "First fill short of stock")} · ${this.date(r.short_fill, true)}<br />
        ${t("Für die Box ab", "For the box starting")} ${this.date(r.short_start, true)}<br />
        ${!r.order ? t("Bestellerinnerung ab ", "Reorder reminder from ") + this.date(r.reorder_on) + " · " + r.lead + t(" Tage Vorlauf", " days’ notice") : nothing}
      </p>` : nothing}
      ${r.pause ? html`<p>${t("Pause", "Paused")} · ${r.pause.map((d: string) => this.date(d, true)).join(" – ")}</p>` : nothing}
      ${r.order ? html`<p class="amber">${t("Bestellt", "Ordered")} · ${this.num(r.order.q / 4)} · ${this.date(r.order.due, true)}</p>` : nothing}
      ${(r.lots || []).map((l: Dict, i: number) => html`<div class="row"><span>${this.num(l.q / 4)} · ${t("Verfall", "Expiry")} ${this.date(l.end, true)}</span>${this.write ? html`<button type="button" class="chip" @click=${() => this.open("discard", r, i)}>${t("Entfernen", "Remove")}</button>` : nothing}</div>`)}
      ${btn("deliver_demo", t("Lieferung eintragen", "Record delivery"))}
      ${r.order ? btn("cancel_order", t("Bestellung stornieren", "Cancel order")) : btn("order", t("Als bestellt markieren", "Mark as ordered"))}
      ${(!r.slots || r.extra) && !r.unset && !r.paused ? btn("withdraw", t("Bedarf entnehmen", "Withdraw as needed")) : nothing}
      ${btn("correct_demo", t("Bestand korrigieren", "Correct stock"))}
      ${btn("save_demo", t("Präparat bearbeiten", "Edit item"))}
      ${btn("pause", r.pause ? t("Pause ändern", "Edit pause") : t("Pause eintragen", "Schedule pause"))}
      ${r.pause ? btn("resume", t("Pause aufheben", "Remove pause")) : nothing}`;
  }

  table(s: Plan) {
    const fill = this.op === "fill_demo",
      t = this.t,
      options: Dict[] = fill ? s.fill_options : [],
      selected = options[this.fillIndex],
      last = options[this.fillCount - 1],
      n = fill ? s.duration : 7;
    const headers = Array.from({ length: n }, (_, i) =>
      fill ? this.date(shift(selected.start, i)) : this.days[i],
    );
    return html`${
        fill
          ? html`${options.length > 1 ? html`<label>
                ${t("Wie viele Boxen bereitest du vor?", "How many boxes are you preparing?")}
                <select name="fillCount" @change=${(event: Event) => {
                  this.fillCount = Number((event.target as HTMLSelectElement).value);
                  this.fillIndex = this.fillCount - 1;
                  this.period = 0;
                }}>
                  ${options.map((p, i) => html`<option value=${i + 1} .selected=${i + 1 === this.fillCount}>
                    ${i + 1} ${i ? t("Boxen", "boxes") : t("Box", "box")} · ${this.date(s.start)} – ${this.date(p.end)}
                  </option>`)}
                </select>
              </label>` : nothing}
              ${this.fillCount > 1 ? html`<div class="switches dates">
                ${options.slice(0, this.fillCount).map((p, i) => html`<button type="button"
                  aria-pressed=${this.fillIndex === i} @click=${() => { this.fillIndex = i; this.period = 0; }}>
                  Box ${p.box} · ${this.date(p.start)}
                </button>`)}
              </div>` : nothing}
              <p>Box ${selected.box} · ${this.date(selected.start, true)} – ${this.date(selected.end, true)}</p>
              <p class="sub">
                ${t("Beim Buchen wird der Gesamtbedarf aller ausgewählten Boxen sofort vom Vorrat abgezogen. Pausen sind eingerechnet.", "Booking immediately deducts the total for all selected boxes from stock. Pauses are included.")}
              </p>
              ${this.write && this.fillCount === 1 ? this.preparedButton(s) : nothing}`
          : html`<p>
              ${t("Wochenplan vor Abzug von Pausen. Importierte Angaben mit der Vorlage vergleichen.", "Weekly schedule before pauses. Compare imported entries with the original.")}
            </p>`
      }
      <div class="switches dates">
        ${headers.map((d, i) => html`<button type="button" aria-pressed=${this.period === i} @click=${() => (this.period = i)}>${d}</button>`)}
      </div>
      <div class="overview head">
        <span>${t("Präparat", "Item")}</span
        >${this.times.map((time) => html`<span>${time}</span>`)}
      </div>
      ${s.rows.map((r) => {
        const amount = selected?.amounts[r.name];
        const slots: number[][] | null = fill ? amount?.slots ?? r.upcoming : r.slots;
        return html`<div class="overview">
          <span
            ><strong>${r.name}</strong
            ><small>${r.strength}</small>
            ${r.review ? html`<small class="amber">${t("Entwurf", "Draft")}</small>` : nothing}</span
          >
          ${slots ? slots[this.period].map((x) => html`<b>${x ? this.num(x / 4) : "·"}</b>`) : html`<span class="wide">${t("Bei Bedarf", "As needed")}</span>`}
          <span class="annot"
            >${fill && slots ? (this.fillCount > 1 ? "Box " + selected.box + " · " + this.num(amount.cost) + " / " : "") +
              t("Abzug gesamt ", "Total deduction ") + this.num(last.amounts[r.name].total) +
              t(" · Vorrat ", " · Stock ") + this.stock(r) : ""}
            ${r.pause ? " · " + t("Pause ", "Paused ") + r.pause.join(" – ") : ""}
            ${r.extra ? t("Zusätzlich bei Bedarf", "Also as needed") : ""}
            ${r.note}</span
          >
        </div>`;
      })}
      ${
        fill && s.gaps.some((g: Dict) => g.pending)
          ? html`<section class="warn">
              <h2>${t("Unvollständig", "Incomplete")}</h2>
              ${s.gaps.filter((g: Dict) => g.pending).map((g: Dict) => html`<p>${this.issue(g)}</p>`)}
              <p>
                ${t("Eingetragene Fehlmengen sind bereits abgezogen. Reine Notizen ändern die Buchung nicht.", "Missing units are already excluded. Notes alone do not change the deduction.")}
              </p>
            </section>`
          : nothing
      }
      ${fill && last.missing.length ? html`<p class="error">Box ${last.box} · ${t("Plan oder gültigen Vorrat prüfen", "Check schedule or valid stock")} · ${last.missing.join(", ")}</p>` : nothing}`;
  }
  form(s: Plan) {
    const t = this.t,
      r = this.row!,
      f = this.field;
    switch (this.op) {
      case "gap":
        return this.gapForm(s);
      case "resolve": {
        const g = s.gaps[this.index];
        return html`<p>Box ${g.box} · ${this.issue(g)}</p>
          ${g.pending ? html`<p>${t("Beim Entfernen einer Fehlmenge wird wieder die volle Planmenge für die Buchung vorgesehen.", "Removing a shortage restores the full scheduled quantity for booking.")}</p>` : g.q && this.write ? this.check(t("Jetzt vom Vorrat abziehen", "Deduct from stock now") + " · " + this.num(g.q / 4), "deduct") : nothing}
          <p class="sub">
            ${t("Ohne Abbuchung wird nur der Hinweis geschlossen.", "Without a deduction only the note is closed.")}
          </p>`;
      }
      case "details":
        return this.details(r);
      case "prepared": {
        const period = s.periods[this.index];
        const advance = period.start === s.start ? s.duration : 0;
        const standard = s.rows.filter((item) => item.slots && item.lead === 21);
        return html`<p><strong>Box ${period.box} · ${this.date(period.start)} – ${this.date(period.end, true)}</strong></p>
          <p>${t("Nur übernehmen, wenn diese Box bereits vorbereitet ist und der eingetragene Vorrat nur die Stücke außerhalb der Boxen enthält.", "Only continue if this box is already prepared and your recorded stock includes only units outside the boxes.")}</p>
          <p>${t("Der Vorrat bleibt unverändert. Offene Hinweise bleiben erhalten.", "Stock stays unchanged. Open issues are kept.")}</p>
          <p class="blue">${t("Nächste Befüllung", "Next fill")} · ${this.date(shift(s.sunday, advance), true)} · Box ${advance ? s.box % s.boxes + 1 : s.box}<br />
          ${t("Für den Zeitraum", "For the period")} ${this.date(shift(s.start, advance))} – ${this.date(shift(s.end, advance), true)}</p>
          ${standard.length ? html`${this.select(
            t("Bestellerinnerung für Präparate mit 21 Tagen Vorlauf", "Reorder reminders for items with a 21-day lead"),
            "reset_lead",
            [
              ["", t("21 Tage beibehalten", "Keep 21 days")],
              ["14", t("Auf 14 Tage ändern", "Change to 14 days")],
            ], "",
          )}<p class="sub">${standard.map((item) => item.name).join(", ")}</p>` : nothing}`;
      }
      case "save_demo":
        return this.editor(s, this.row);
      case "accept_import":
      case "overview":
      case "fill_demo":
        return this.table(s);
      case "deliver_demo":
        return html`<label
            >${t("Präparat", "Item")}<select
              name="name"
              @change=${(e: any) => {
                this.row = s.rows.find((x) => x.name === e.target.value);
              }}
            >
              ${[...s.rows].sort((a, b) => a.name.localeCompare(b.name, language(this.hass))).map((x) => html`<option value=${x.name} .selected=${x === r}>${x.name} · ${x.strength} · ${this.stock(x)}</option>`)}
            </select></label
          >
          ${keyed(
            r.name,
            html`${f(t("Liefermenge in Stück", "Delivered units"), "amount", r.order ? r.order.q / 4 : "", "text", true)}
            ${r.pack ? html`<button type="button" class="chip" @click=${() => (this.dlg.querySelector<HTMLInputElement>("[name=amount]")!.value = String(r.pack))}>+ ${t("Eine Packung einsetzen", "Use one pack")} · ${r.pack}</button>` : nothing}
            ${
              r.unset
                ? html`${f(t("Bestand vor der ersten Lieferung", "Stock before the first delivery"), "prior")}
                    <p class="sub">
                      ${t("Leer lassen, wenn unbekannt. Frühere Lieferungen zählen mit.", "Leave blank if unknown. Earlier deliveries are included.")}
                    </p>`
                : nothing
            }
            ${f(t("Verfallsdatum (optional)", "Expiry (optional)"), "expiry", "", "date")}
            ${r.order ? this.check(t("Offene Bestellung verrechnen", "Apply to pending order"), "against", true) : nothing}`,
          )}`;
      case "order":
        return html`${f(t("Bestellte Stückzahl", "Ordered units"), "amount", r.pack, "text", true)}
        ${f(t("Lieferung prüfen ab", "Follow up from"), "due", shift(s.today, 3), "date", true)}`;
      case "correct_demo":
        return html`${f(t("Gezählter Gesamtbestand", "Counted total"), "amount", r.unset ? "" : r.qty, "text", true)}${f(t("Grund", "Reason"), "reason")}
          <p>
            ${t("Datierte Packungen bleiben enthalten. Entferne verbrauchte Packungen zuvor einzeln.", "Dated lots are included. Remove depleted lots first.")}
          </p>`;
      case "withdraw":
        return html`${f(t("Entnommene Stückzahl", "Units taken"), "amount", "", "text", true)}`;
      case "pause":
        return html`${f(t("Von", "From"), "start", r.pause?.[0] || s.today, "date", true)}
          ${f(t("Bis einschließlich", "Through"), "end", r.pause?.[1] || s.today, "date", true)}
          <p>
            ${t("Gilt für künftige Buchungen. Bereits vorbereitete Boxen separat prüfen.", "For future bookings. Check prepared boxes separately.")}
          </p>`;
      case "discard":
        return html`<p>
          ${this.num(r.lots[this.index].q / 4)} · ${this.date(r.lots[this.index].end, true)}
        </p>`;
      case "undo_demo":
        return html`<p>${this.historyTitle(s.entries[0].title)}</p>
          <p>${this.historyNote(s.entries[0])}</p>`;
      case "delete_demo":
      case "cancel_order":
      case "resume":
        return html`<p>${r.name} · ${this.stock(r)}</p>`;
      default:
        return this.adminForm(s);
    }
  }
  async test(target: string) {
    this.busy = true;
    this.err = this.feedback = "";
    try {
      await call(this.hass!, "test", this.s!.id, { target });
      this.feedback = this.t("Testnachricht übergeben.", "Test sent.");
    } catch {
      this.err = this.t("Test fehlgeschlagen.", "Test failed.");
    } finally {
      this.busy = false;
    }
  }
  async run(op: string, data: Dict = {}, key = this.s!.id) {
    const s = this.s!,
      t = this.t;
    this.busy = true;
    try {
      const result = await call(this.hass!, op, key, {
        ...data,
        revision: s.revision,
        version: s.version,
      });
      if (op === "export") {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([JSON.stringify(result)], { type: "application/json" }),
        );
        a.download = "medication-plan-" + s.today + ".json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      } else this.s = result;
      this.close();
      if (["create", "archive", "restore", "delete_plan"].includes(op)) this.nav(0);
      this.notice =
        op === "export"
          ? t("Backup erstellt.", "Backup created.")
          : op === "delete_plan" ? t("Plan gelöscht.", "Plan deleted.") : t("Gespeichert.", "Saved.");
      this.scrollTop = 0;
    } catch (e: any) {
      if (e.code === "conflict" || e.code === "unauthorized" || e.message?.includes("anderen Fenster")) {
        this.close();
        this.busy = false;
        await this.load(key);
        this.err = t(
          "Änderung verworfen. Aktuelle Daten geladen.",
          "Change rejected. Latest data loaded.",
        );
      } else
        this.err = e.code === "invalid_input" && e.message
          ? e.message
          : t("Speichern fehlgeschlagen.", "Could not save changes.");
    } finally {
      this.busy = false;
    }
  }
  async submit(e: SubmitEvent) {
    e.preventDefault();
    if (this.busy || !this.op || this.readonlyDialog) return;
    const v = new FormData(e.target as HTMLFormElement),
      get = (n: string) => String(v.get(n) ?? "").trim();
    const s = this.s!,
      r = this.row,
      op = this.op,
      t = this.t;
    this.err = "";
    this.busy = true;
    try {
      let a: Dict = { name: r?.name, index: this.index, week: s.start };
      if (op === "gap") {
        const p = s.periods[this.index];
        const items: Dict[] = this.draft.map(({date, name, slot, amount, max}) => {
          const raw = amount.trim().replace(",", ".");
          const q = Number(raw) * 4;
          if (!/^\d+([.]\d{1,2})?$/.test(raw) || !Number.isInteger(q) || q <= 0 || q > max) {
            this.period = (Date.parse(date) - Date.parse(p.start)) / 86400000;
            throw Error([this.date(date), name, this.times[slot],
              t("Viertelschritte bis ", "Quarter units up to ") + this.num(max / 4)].join(" · "));
          }
          return {date, name, slot, amount: raw};
        });
        if (this.addNote) items.push({date: get("date"), name: get("name"), slot: +get("slot"), note: get("note")});
        if (!items.length) return;
        a = { start: p.start, items };
      } else if (op === "fill_demo") {
        a = { week: s.start, count: this.fillCount };
      } else if (op === "prepared") {
        a = { week: s.periods[this.index].start };
        if (get("reset_lead") !== "") a.reset_lead = +get("reset_lead");
      } else if (op === "delete_plan") {
        const plan = s.plans[this.index];
        if (get("confirm") !== plan.name)
          throw Error(t("Der Planname stimmt nicht überein.", "The plan name does not match."));
        await this.run(op, {confirm: plan.name}, plan.id);
        return;
      } else if (op === "resolve") {
        a = { index: this.index, deduct: v.has("deduct") };
      } else if (op === "create") {
        a = { name: get("name"), mode: this.mode };
        if (v.has("file")) {
          const file = v.get("file") as File;
          if (file.size > 12000000) throw Error("Max. 12 MB");
          const doc = JSON.parse(await file.text());
          if (this.mode === "backup") a.backup = doc;
          else if (
            ["medication-plan-v1", "medication-test-v1"].includes(doc.format)
          )
            a.rows = doc.rows;
          else throw Error(t("Falsches Importformat.", "Wrong format."));
        }
      } else if (["settings", "access", "notify"].includes(op)) {
        a = { ...s.options };
        if (op === "settings") {
          const file = v.get("image") as File;
          Object.assign(a, {
            name: get("name"),
            person: get("person"),
            sort: get("sort"),
            lead: +get("lead"),
            default: v.has("default"),
            photo: v.has("remove")
              ? ""
              : file?.size
                ? await photo(file)
                : a.photo,
          });
        }
        if (op === "access") {
          a.access = {};
          a.sensors = v.has("sensors");
          for (const u of s.users)
            if (get("role" + u.id)) a.access[u.id] = get("role" + u.id);
        }
        if (op === "notify") {
          const channels = Array.from(v.keys())
            .filter((k) => k.startsWith("channel_"))
            .map((k) => k.slice(8));
          Object.assign(a, {
            target: channels.shift() || "off",
            others: channels,
            time: get("time"),
            language: get("language"),
            refill: v.has("refill"),
            boxes: v.has("boxes"),
            appointments: v.has("appointments"),
          });
        }
      } else if (op === "rotation") {
        a = {
          date: get("date"),
          weeks: +get("weeks"),
          boxes: +get("boxes"),
          box: +get("box"),
        };
      } else if (op === "save_demo") {
        const slots = this.prn
          ? null
          : this.days.map((_, i) =>
              this.times.map((_, j) => {
                const raw = get("d" + i + j).replace(",", ".");
                const q = Number(raw) * 4;
                if (
                  !/^\d+([.]\d{1,2})?$/.test(raw) ||
                  !Number.isInteger(q) ||
                  q > 400
                )
                  throw Error(
                    t(
                      "Bitte alle Felder in Viertelschritten ausfüllen.",
                      "Use quarter units in all fields.",
                    ),
                  );
                return q;
              }),
            );
        a = {
          name: get("name"),
          original: r?.name,
          ingredient: get("ingredient"),
          strength: get("strength"),
          form: get("form"),
          pack: get("pack") ? +get("pack") : null,
          lead: +get("lead"),
          amount: get("amount"),
          extra: v.has("extra"),
          note: get("note"),
          since: get("since"),
          months: get("months") ? +get("months") : null,
          slots,
        };
      } else {
        for (const k of [
          "amount",
          "prior",
          "due",
          "start",
          "end",
          "expiry",
          "reason",
        ])
          if (get(k)) a[k] = get(k);
        a.against = v.has("against");
      }
      await this.run(["notify", "access"].includes(op) ? "settings" : op, a);
    } catch (e: any) {
      this.err = e instanceof SyntaxError
        ? t("Ungültige JSON-Datei.", "Invalid JSON file.")
        : e.message || t("Ungültige Eingabe.", "Invalid input.");
    } finally {
      this.busy = false;
    }
  }
  get readonlyDialog() {
    return ["overview", "details"].includes(this.op) || !this.write;
  }
  modalTitle() {
    const t = this.t;
    return (
      {
        gap: t("Box bearbeiten", "Box details"),
        resolve: t("Offener Hinweis", "Open issue"),
        create: t("Neuer Plan", "New plan"),
        order: t("Bestellen", "Order"),
        cancel_order: t("Bestellung stornieren", "Cancel order"),
        details: this.row?.name,
        settings: t("Person und Plan", "Person and plan"),
        access: t("Zugriff und Sensoren", "Access and sensors"),
        notify: t("Benachrichtigungen", "Notifications"),
        export: t("Backup exportieren", "Export backup"),
        rotation: t("Boxen und Befülltag", "Boxes and fill day"),
        delete_plan: t("Plan löschen", "Delete plan"),
        archive: t("Plan archivieren", "Archive plan"),
        deliver_demo: t("Lieferung eintragen", "Record delivery"),
        correct_demo: t("Bestand korrigieren", "Correct stock"),
        fill_demo: t("Befüllung prüfen", "Review fill"),
        prepared: t("Vorbereitete Box übernehmen", "Record a prepared box"),
        overview: t("Medikamentenplan", "Schedule"),
        save_demo: this.row
          ? t("Präparat bearbeiten", "Edit item")
          : t("Präparat hinzufügen", "Add item"),
        undo_demo: t("Rückgängig machen", "Undo"),
        delete_demo: t("Präparat löschen", "Delete item"),
        accept_import: t("Import prüfen", "Review import"),
        withdraw: t("Bedarf entnehmen", "Withdraw as needed"),
        pause: t("Pause eintragen", "Schedule pause"),
        resume: t("Pause aufheben", "Remove pause"),
        discard: t("Packung entfernen", "Remove lot"),
      } as Dict
    )[this.op];
  }
  rotationInfo() {
    if (this.op !== "rotation") return;
    const form = this.dlg.querySelector("form")!;
    const num = form.querySelector<HTMLInputElement>("input[name=box]")!;
    const v = new FormData(form),
      d = String(v.get("date"));
    num.min = "1";
    num.max = String(v.get("boxes"));
    if (+num.value > +num.max) num.value = num.max;
    const boxes = Number(v.get("boxes")), days = 7 * Number(v.get("weeks"));
    form.querySelector("#rotationPreview")!.textContent =
      d && num.value && num.validity.valid ? Array.from({ length: boxes }, (_, i) => {
        const box = (+num.value + i) % boxes + 1;
        const dates = this.date(shift(d, 1 + i * days)) + " – " + this.date(shift(d, (i + 1) * days));
        return "Box " + box + " · " + dates + (i === boxes - 1
          ? this.t(" · neu befüllen am ", " · fill on ") + this.date(d) : "");
      }).join("\n") : "";
  }

  render() {
    const s = this.s,
      t = this.t,
      o = s?.options;
    const pending = s?.rows.filter((r) => r.review).length;
    const tabs = this.tabs;
    const submit =
      (
        {
          gap: t("Speichern", "Save") + (this.draft.length || this.addNote ? " (" + (this.draft.length + Number(this.addNote)) + ")" : ""),
          delete_plan: t("Endgültig löschen", "Delete permanently"),
          resolve: t("Erledigt", "Resolve"),
          create: t("Plan anlegen", "Create plan"),
          accept_import: t("Import übernehmen", "Accept import"),
          deliver_demo: t("Lieferung buchen", "Record delivery"),
          prepared: t("Ohne Abzug übernehmen", "Record without deduction"),
          fill_demo: this.fillCount + " " + (this.fillCount === 1 ? t("Box", "box") : t("Boxen", "boxes")) +
            (s?.gaps.some((g: Dict) => g.pending) ? t(" unvollständig buchen", " · book incomplete") : t(" buchen", " · book")),
          export: t("Herunterladen", "Download"),
          undo_demo: t("Rückgängig machen", "Undo"),
          delete_demo: t("Löschen", "Delete"),
          archive: t("Archivieren", "Archive"),
          withdraw: t("Entnahme buchen", "Record withdrawal"),
        } as Dict
      )[this.op] || t("Speichern", "Save");
    return html`<header>
        <div class="toolbar">
          ${this.narrow ? html`<button class="menu flat" aria-label=${t("Menü", "Menu")} @click=${() => this.dispatchEvent(new CustomEvent("hass-toggle-menu", { bubbles: true, composed: true }))}>${icon("menu")}</button>` : nothing}
          <h1>${icon("pill")} ${t("Medikamente", "Medication")}</h1>
          ${s?.id && this.admin ? html`<button class="chip notify" @click=${() => this.open("notify")}>${icon("bell")} ${o!.target === "off" ? t("Aus", "Off") : o!.time}</button>` : nothing}
        </div>
      </header>
      <main>
        ${
          this.err && !this.op
            ? html`<p class="error" role="alert">${this.err}</p>
                <button @click=${() => this.load()}>
                  ${t("Aktualisieren", "Refresh")}
                </button>`
            : nothing
        }
        ${this.notice ? html`<p class="notice" role="status">${this.notice}</p>` : nothing}
        ${
          !s
            ? nothing
            : !s.id
              ? html`<section class="start">
                  ${icon("pill")}
                  <h2>${t("Medikamentenpläne", "Medication plans")}</h2>
                  ${this.languagePicker()}
                  ${
                    this.admin
                      ? html`<p>
                            ${t("Lege einen Plan an oder lade eine Sicherung.", "Create a plan or restore a backup.")}
                          </p>
                          <button
                            class="primary"
                            @click=${() => this.open("create")}
                          >
                            ${t("Neuer Plan", "New plan")}</button
                          >${this.directory(s)}`
                      : html`<p>
                          ${t("Für dich ist kein Plan freigegeben.", "No shared plans.")}
                        </p>`
                  }
                </section>`
              : html` <div class="navigation">
                    <div class="person">
                      ${o!.photo ? html`<img alt="" src=${o!.photo} />` : html`<i>${(o!.person || o!.name).slice(0, 1).toUpperCase()}</i>`}
                      <label class="picker"
                        >${o!.person || t("Aktiver Plan", "Active plan")}
                        ${!this.write ? t("· Leserechte", "· Read only") : ""}
                        <select
                          aria-label=${t("Aktiver Plan", "Active plan")}
                          ?disabled=${this.busy}
                          @change=${(e: any) => this.load(e.target.value)}
                        >
                          ${s.plans.filter((p) => !p.archived).map((p) => html`<option value=${p.id} .selected=${p.id === s.id}>${p.name}</option>`)}
                        </select></label
                      >
                    </div>
                    ${this.admin ? html`<button class="chip" @click=${() => this.open("create")}>${icon("plus")} ${t("Neuer Plan", "New plan")}</button>` : nothing}
                  </div>
                  <nav>
                    ${tabs.map((name, i) => (i === 4 && !this.write ? nothing : html`<button aria-current=${this.page === i ? "page" : "false"} @click=${() => this.nav(i)}>${icon((["calendar", "pill", "cart", "history", "gear"] as const)[i])}<span>${name}</span></button>`))}
                  </nav>
                  ${pending && this.page < 3 ? html`<button class="review importcheck" @click=${() => this.open(this.write ? "accept_import" : "overview")}>${t("Import prüfen", "Review import")} · ${pending} ${icon("list")}</button>` : nothing}
                  ${
                    this.page === 0
                      ? this.overview(s)
                      : this.page < 3
                        ? this.list(s, this.page === 1)
                        : this.page === 3
                          ? html`<section class="stock">
                              <h2>${tabs[3]}</h2>
                              ${
                                s.entries.length
                                  ? s.entries.map(
                                      (e, i) =>
                                        html`<div class="entry">
                                          <small
                                            >${this.date(e.day, true)}</small
                                          ><strong
                                            >${this.historyTitle(e.title)}</strong
                                          >
                                          <p>${this.historyNote(e)}</p>
                                          ${!i && s.canUndo && this.write ? html`<button class="chip" @click=${() => this.open("undo_demo")}>${icon("reset")} ${t("Rückgängig machen", "Undo")}</button>` : nothing}
                                        </div>`,
                                    )
                                  : html`<p class="empty">
                                      ${t("Noch keine Buchungen.", "No entries yet.")}
                                    </p>`
                              }
                            </section>`
                          : this.settings(s)
                  }`
        }
      </main>
      <dialog
        aria-labelledby="modal-title"
        @cancel=${(e: Event) => {
          e.preventDefault();
          if (!this.busy) this.close();
        }}
      >
        ${
          s && this.op
            ? keyed(
                this.op,
                html`<form
                  @submit=${this.submit}
                  @keydown=${this.editorKeydown}
                  @input=${() => this.rotationInfo()}
                >
                  <h2 id="modal-title">${this.modalTitle()}</h2>
                  ${this.row && !["details", "deliver_demo"].includes(this.op) ? html`<p>${this.row.name} · ${this.row.strength}</p>` : nothing}
                  ${this.form(s)}
                  ${this.err ? html`<p class="error" role="alert">${this.err}</p>` : nothing}
                  <div class="actions">
                    <button
                      type="button"
                      class="flat"
                      ?disabled=${this.busy}
                      @click=${() => this.close()}
                    >
                      ${this.readonlyDialog ? t("Schließen", "Close") : t("Abbrechen", "Cancel")}
                    </button>
                    ${
                      this.readonlyDialog
                        ? nothing
                        : html`<button
                            class=${["delete_demo", "delete_plan", "discard", "archive"].includes(this.op) ? "primary red" : "primary"}
                            type="submit"
                            ?disabled=${this.busy || (this.op === "gap" && !this.draft.length && !this.addNote) || (this.op === "fill_demo" && s.fill_options[this.fillCount - 1].missing.length > 0)}
                          >
                            ${submit}
                          </button>`
                    }
                  </div>
                </form>`,
              )
            : nothing
        }
      </dialog>`;
  }
}
if (!customElements.get("medication-manager-panel"))
  customElements.define("medication-manager-panel", Panel);

class MedicationCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    s: { state: true },
    config: { state: true },
    error: { state: true },
  };
  hass?: HA;
  config?: Dict;
  s?: Plan;
  timer = 0;
  seq = 0;
  error = false;
  private onLanguageChange = () => this.requestUpdate();
  setConfig(c: Dict) {
    this.config = c;
    this.s = undefined;
    void this.refresh();
  }
  getCardSize() {
    return 3;
  }
  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("medication-manager-language", this.onLanguageChange);
    this.timer = window.setInterval(() => this.refresh(), 60000);
    void this.refresh();
  }
  disconnectedCallback() {
    clearInterval(this.timer);
    window.removeEventListener("medication-manager-language", this.onLanguageChange);
    this.seq++;
    super.disconnectedCallback();
  }
  protected updated(c: Map<PropertyKey, unknown>) {
    if (
      c.has("hass") &&
      (c.get("hass") as HA)?.user?.id !== this.hass?.user?.id
    ) {
      this.s = undefined;
      void this.refresh();
    }
  }
  async refresh() {
    if (!this.hass || !this.config || !this.isConnected) return;
    const seq = ++this.seq;
    try {
      const s = await call(this.hass, "read", this.config.plan || "");
      if (seq !== this.seq) return;
      this.s =
        s.id && (!this.config.plan || this.config.plan === s.id)
          ? s
          : undefined;
      this.error = !this.s;
    } catch {
      if (seq === this.seq) {
        this.s = undefined;
        this.error = true;
      }
    }
  }
  render() {
    const s = this.s,
      en = language(this.hass) === "en",
      locale = en ? "en-GB" : "de-DE",
      stock = this.localName === "medication-stock-card";
    return html`<ha-card
      ><div style="padding:18px;line-height:1.75;overflow-wrap:anywhere">
        ${
          s
            ? html`<strong>${s.options.name}</strong> ${
                  stock
                    ? s.rows
                        .slice(0, Math.max(1, Number(this.config?.limit) || 5))
                        .map(
                          (r) =>
                            html`<div>
                              ${r.name} · ${r.unset ? "?" : r.qty.toLocaleString(locale)}
                              ${r.count === null ? "" : " · " + r.count + (en ? (r.count === 1 ? " fill" : " fills") : (r.count === 1 ? " Befüllung" : " Befüllungen"))}
                            </div>`,
                        )
                    : html`<div>Box ${s.box} · ${new Date(s.sunday + "T12:00:00").toLocaleDateString(locale)}</div>
                        <div>
                          ${en ? "Reorder / follow up" : "Nachbestellen / nachfragen"}
                          · ${s.alerts.length}
                        </div>
                        <div>
                          ${en ? "Box issues" : "Boxhinweise"} ·
                          ${s.gaps.length}
                        </div>
                        <div>
                          ${en ? "Check" : "Prüfen"} · ${s.missing.length}
                        </div>`
                }`
            : this.error
              ? en
                ? "No shared plan"
                : "Kein freigegebener Plan"
              : "…"
        }
        <a
          style="color:var(--primary-color);display:block;margin-top:8px"
          href="/medikamente"
          >${en ? "Open medication manager" : "Medikamente öffnen"} ›</a
        >
      </div></ha-card
    >`;
  }
}
for (const type of ["medication-summary-card", "medication-stock-card"]) {
  if (!customElements.get(type)) {
    customElements.define(type, class extends MedicationCard {});
    const w = window as any;
    w.customCards = w.customCards || [];
    w.customCards.push({
      type,
      name: type.includes("summary")
        ? "Medication Manager · Overview"
        : "Medication Manager · Stock",
      preview: true,
    });
  }
}
