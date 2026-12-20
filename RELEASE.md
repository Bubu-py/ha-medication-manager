# Medication Manager 1.0.0-rc.1

[Installation](README.md#installation) · [Deutsche Anleitung](README.de.md) · [Privacy and permissions](PRIVACY.md)

This release candidate adds local medication plans to Home Assistant. It includes a sidebar panel, two dashboard cards and optional sensors. The interface and reminders are available in English and German.

## What you can do

- Prepare up to six pill boxes covering one to four weeks each. Review the planned quantities by day and time before deducting stock.
- Mark missing items across multiple days in one step. Record partial quantities, undo a selection or deduct the missing units when you add them later.
- Track deliveries, remaining stock, expiry dates and reorder reminders separately for each plan.
- Grant read or edit access to individual Home Assistant users. Administrators can archive plans, restore them or permanently delete them after confirming the plan name.

## Before you start

Back up Home Assistant and try the example plan first. Plan exports contain unencrypted personal data. Keep them private and remove identifying information from screenshots before reporting an issue.

The integration does not verify prescriptions or confirm that anyone took a dose. Reminders cover planning and stock. Delivery depends on your Home Assistant notification setup.
