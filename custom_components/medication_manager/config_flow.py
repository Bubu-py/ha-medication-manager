"""Single local instance, configured from Devices & Services."""

import voluptuous as vol
from homeassistant.config_entries import ConfigFlow

from . import DOMAIN


class MedicationFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is None:
            return self.async_show_form(step_id="user", data_schema=vol.Schema({}))
        return self.async_create_entry(title="Medication Manager", data={})

    async def async_step_import(self, user_input):
        return await self.async_step_user({})
