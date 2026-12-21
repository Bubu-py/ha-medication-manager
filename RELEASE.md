# Medication Manager 1.0.0

[Installation](README.md#installation) · [Deutsche Anleitung](README.de.md) · [Privacy and permissions](PRIVACY.md)

The first stable version adds local medication plans to Home Assistant. It includes a sidebar panel, two dashboard cards and optional sensors. The interface and reminders are available in English and German.

## What you can do

- Prepare up to six pill boxes covering one to four weeks each. Review the planned quantities by day and time before deducting stock.
- Mark missing items across multiple days in one step. Record partial quantities, undo a selection or deduct the missing units when you add them later.
- Track deliveries, remaining stock, expiry dates and reorder reminders separately for each plan.
- Grant read or edit access to individual Home Assistant users. Administrators can archive plans, restore them or permanently delete them after confirming the plan name.

## Updating an existing plan

Back up Home Assistant, install the update and restart Home Assistant. Refresh the panel. Plans, stock and individual reminder settings load automatically.

- Check the next preparation date, box number and period. Changing the rotation does not deduct stock. If a box is already filled and you counted only the remaining stock, choose **Record without deduction** once for that period.
- You can book consecutive boxes together. Review the total first. A shortage stops the entire booking. Undo boxes individually in reverse order. Overlapping bookings are blocked.
- Reorder reminders use the first preparation date with a shortage. New plans default to 14 days of notice. Existing items keep their lead times unless you choose to change them.
- Use Tab and Shift+Tab between dose fields. Copying Monday to the week now removes redundant leading zeros.

## Before you start

Back up Home Assistant and try the example plan first. Plan exports contain unencrypted personal data. Keep them private and remove identifying information from screenshots before reporting an issue.

The integration does not verify prescriptions or confirm that anyone took a dose. Reminders cover planning and stock. Delivery depends on your Home Assistant notification setup.
