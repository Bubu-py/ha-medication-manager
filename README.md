# Medication Manager for Home Assistant

[Deutsch](README.de.md) · [Installation](#installation) · [Missing items](#mark-missing-items) · [Privacy and permissions](PRIVACY.md) · [Release notes](RELEASE.md)

Manage medication schedules, prepare weekly pill boxes and track stock in Home Assistant. Each plan has its own inventory, reminders, access list and history. The integration stores its data locally.

**Version 1.0.0** · Try the example plan before entering personal data. Medication Manager records what you enter. It cannot verify a prescription, confirm that someone took a dose or guarantee notification delivery.

![Example plan showing two weekly pill boxes, stock levels and items to reorder](docs/screenshots/overview-en.png)

## Installation

Medication Manager runs inside your existing Home Assistant installation (2026.2.0 or later). The panel and dashboard cards are included. No extra service or build step is required. Back up Home Assistant before installing or updating.

### Marketplace and HACS

[Open Medication Manager in Home Assistant](https://my.home-assistant.io/redirect/hacs_repository/?owner=Bubu-py&repository=ha-medication-manager&category=integration). Add the custom repository if prompted, then install the integration.

In Home Assistant 2026.11 and later, you can also use **Settings → Marketplace → Add from link** with the repository URL below. On earlier versions with HACS, follow these steps.

1. In HACS, open **⋮ → Custom repositories**.
2. Enter `https://github.com/Bubu-py/ha-medication-manager`, select **Integration** and choose **Add**.
3. Open **Medication Manager** in HACS and select **Download**.
4. Restart Home Assistant.

### Manual installation

1. Download **Source code (zip)** for `1.0.0` from [GitHub Releases](https://github.com/Bubu-py/ha-medication-manager/releases) and extract the archive.
2. Copy only the [medication_manager](custom_components/medication_manager) folder into `custom_components` in your Home Assistant configuration directory. Check that `/config/custom_components/medication_manager/manifest.json` exists.
3. Restart Home Assistant.

### First setup

Go to **Settings → Devices & services → Add integration** and search for **Medication Manager**. Open **Medication** in the sidebar and choose **New plan → Example data** to try it out.

### Updates

Use **Settings → Updates** for Marketplace installations, update through HACS or replace the `medication_manager` folder for a manual installation. Restart Home Assistant and refresh the browser. Your existing plans load automatically. The update preserves stock and individual lead times. Check the rotation before booking your next box.

## Language

The panel and both cards follow the Home Assistant user language by default. Choose **Settings → Display language** to override it for your account in this browser. You can select **Deutsch**, **English** or **Match Home Assistant**. Unsupported languages fall back to English. The sidebar label follows the Home Assistant system language.

**Settings → Notifications → Notification language** controls messages for all recipients of that plan. New plans use the current display language initially. Restoring a backup keeps the saved notification language. Names and free text remain in their original language.

## Prepare a box

1. Under **Settings → Person and plan**, choose a name, optional photo, default plan, sort order and reorder lead time.
2. Under **Boxes and fill day**, set one to six boxes, one to four weeks per box, the next box number and a preparation date. The next box starts the following day plus the time covered by the other boxes. With two weekly boxes and a Sunday preparation date, the second box starts eight days later.
3. In **Medication**, add an item. Enter amounts in quarter units for morning, noon, evening and night. You can copy Monday to all days, mark an item as needed or set a review date. Verify imported schedules before accepting them.
4. Enter the stock outside your boxes under **Stock**. An empty starting quantity means the stock is unknown. A count of zero means there are no units available.
5. In **Overview → Prepare boxes**, select one or more consecutive boxes. Check the dates, daily amounts and total deduction. Booking deducts stock immediately. If any selected box lacks valid stock, none of the boxes are booked. Undo individual boxes in reverse order under **History**.

**Starting with prepared boxes** – Existing plans load automatically after an update. If the next box is already prepared and your count only includes stock outside the boxes, choose **Record without deduction** for that period. Check the dates and lead time before confirming. Recording the next open box advances the rotation by one period. For an earlier period, open its tile and confirm it without deduction to keep the current preparation date. Open issues stay on record. A past due date never triggers an automatic booking.

**Reorder reminders** – New plans default to 14 days. Each item has its own lead time. The date under **Reorder** is the first preparation date when stock will fall short. Open the item to see when the reminder starts and which box period it covers.

### Mark missing items

Open the box in **Overview** and choose a week and day. Each day lists the scheduled items by time, excluding paused items, drafts and as-needed-only items.

- Tap **−** to mark the remaining quantity missing. Edit the amount for a partial shortage. Tap **+** to undo a selection.
- Select more items across days and weeks. Save once. You can undo that whole change in **History**.
- Choose **Add a note without a quantity** to flag a day or the entire box without changing the amount to deduct.

<img src="docs/screenshots/box-en.png" width="510" alt="Two-week box with missing items on Monday and Tuesday and the scheduled morning and evening quantities">

The sample plan schedules one unit of Alpha every morning. Mark it missing on Monday and Tuesday. Booking that weekly box deducts five units. If you add a unit later, open the relevant issue and choose **Deduct from stock now** when resolving it.

Open issues remain visible after rotation. Recording an issue for a previously booked box leaves past deductions unchanged. If the original deduction was too large, undo it or correct the counted stock. Review already prepared boxes separately after changes to pauses or rotation.

## Stock and orders

An order increases stock only when a delivery is recorded. Partial deliveries leave the remaining quantity on order. For the first delivery, the starting balance means stock before the delivery. For a correction, count all stock outside the boxes, including deliveries.

Record lots with different expiry dates separately. A fill uses the earliest lot valid through the last day of the box period, then undated stock. The panel flags expired lots and those expiring within 30 days. Removing a lot deducts its remaining quantity. A corrected total cannot be lower than the sum of the dated lots.

A pause includes both dates. As-needed withdrawals require known stock and an item marked for as-needed use.

## Sharing, reminders and deletion

Admins can grant view or edit access per plan under **Settings → Access and sensors**. See [Privacy and permissions](PRIVACY.md) before sharing data or enabling sensors.

Under **Notifications**, select the Home Assistant bell or registered mobile app destinations, a time, language and categories. Test the destination and save. The integration sends a daily summary when tasks are due. Reminders cover stock, orders, expiry dates, reviews and boxes. They do not monitor doses.

Archiving preserves the plan and disables access grants, sensors and reminders. To delete a plan permanently, an admin selects **Settings → Delete plan** or **Delete** next to an archived plan and enters its exact name. This removes the plan and its history from the current store. Backups and Home Assistant recorder data remain.

## Dashboard cards and automations

The integration registers both cards automatically. Refresh the dashboard and add a manual card. Both cards respect plan permissions. Omit `plan` to use the available default plan. The stock card accepts an optional `limit`.

```yaml
type: custom:medication-summary-card
plan: "PLAN_ID_FROM_SETTINGS"
```

```yaml
type: custom:medication-stock-card
plan: "PLAN_ID_FROM_SETTINGS"
limit: 5
```

When enabled, plan sensors report reorder alerts (`reorder`), items blocking a fill (`missing`), incomplete periods (`incomplete`) and the next preparation date (`next`). Item sensors report stock (`stock`) and full box periods remaining (`fills`). Search Home Assistant entities for “Medication” and the first eight characters of the plan or item ID.

Enabling sensors also enables the `medication_manager_changed` event. This example creates a bell notification when someone reports a box issue.

```yaml
alias: Report a box issue
triggers:
  - trigger: event
    event_type: medication_manager_changed
    event_data:
      plan: "PLAN_ID_FROM_SETTINGS"
      action: gap
actions:
  - action: persistent_notification.create
    data:
      title: "Pill box"
      message: "There is a new issue to review."
```

## Backup and import

**Export backup** creates an unencrypted JSON file containing the profile, photo, inventory, schedules, lots, orders, open issues, booked periods and up to 50 history entries. Restore a trusted backup under a new name through **New plan → Restore backup**. Sharing, sensors and destinations start disabled. The panel accepts files up to 12 MB. Keep separate Home Assistant backups for larger installations.

For a new schedule without stock, import 1 to 100 draft items. The four daily quantities represent morning, noon, evening and night.

```json
{
  "format": "medication-plan-v1",
  "rows": [
    {"name": "Example A", "mode": "fixed", "daily": [1, 0, 0, 0]},
    {"name": "Example B", "mode": "prn"},
    {"name": "Example C", "mode": "open"}
  ]
}
```

## License

Medication Manager is available under the [MIT License](LICENSE). The bundled Lit runtime retains its [BSD 3-Clause license](custom_components/medication_manager/LIT-LICENSE.txt).
