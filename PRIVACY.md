# Privacy and permissions

[Deutsch](PRIVACY.de.md) · [User guide](README.md)

## Local data

Medication Manager stores plans, optional photos, quantities, schedules, orders, notes, access grants, reminder destinations and up to 50 previous states per plan in `.storage/medication_manager.v1`. The plan also retains the start and end dates of booked periods after they leave the undo history to prevent double deductions. These dates are included in plan exports. The file contains sensitive information in plain text. Anyone with access to the configuration directory or its backups may be able to read it.

The integration uses no telemetry or dedicated cloud account. Home Assistant and any notification services you enable may send data outside your network.

A display language override is stored in this browser under the Home Assistant user ID. The preference contains only the language code. Selecting **Match Home Assistant** removes it. If browser storage is unavailable, the selection lasts for the current session.

## Who can access a plan?

| Role | Access |
| --- | --- |
| Home Assistant administrator | All plans, archives, deletion, profiles, exports, destinations, permissions and sensors |
| Editor | Shared plan, photo, history, schedules, inventory, item deletion, box changes and undo |
| Viewer | Shared plan, photo and history, with no editing |
| No grant | Sidebar entry and empty panel only |

The server checks permissions on every WebSocket request. Revoking access cannot erase copies or instantly clear a screen already showing a plan. The visible panel normally refreshes every 45 seconds when idle. Cards refresh every minute. Sign out after using shared devices.

## Sensors and notifications

- Sensors are disabled by default. Enabling them exposes values through Home Assistant entities, automations and history outside the plan access list. Neutral identifiers still allow inferences from timing and quantities. Disabling sensors leaves previous recorder data in place.
- Other users may see Home Assistant bell notifications. Mobile messages may pass through external providers and appear on lock screens. The title and categories reveal that the reminders concern medication. The summary omits names, medications and doses.

## Retention and deletion

Archiving preserves a plan and disables sharing, sensors and reminders. Deleting an item can be undone through history. Only administrators can permanently delete a plan from the current store after entering its name. Deleting a plan also removes its profile, inventory, history, permissions and scheduled reminders.

Earlier stores, exports, backups, entity records, recorder history and delivered push messages remain. Uninstalling the integration does not automatically erase the store. Keep exports and backup directories private. Use fictional data in screenshots, issue reports and examples.
