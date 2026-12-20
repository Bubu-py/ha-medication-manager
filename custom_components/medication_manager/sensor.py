"""Opt-in HA sensors. No person, medicine, dose or free text in entity names."""

from homeassistant.components.sensor import SensorEntity
from homeassistant.core import callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect
from homeassistant.util import dt

from . import DOMAIN, SIGNAL
from .model import preview


async def async_setup_entry(hass, entry, async_add_entities):
    entities = {}

    @callback
    def update():
        values = {}
        for key, p in hass.data[DOMAIN]["db"]()["plans"].items():
            if p["archived"] or not p["settings"]["sensors"]:
                continue
            info = preview(p["state"], dt.now().date())
            values[key + "_reorder"] = len(info["alerts"])
            values[key + "_missing"] = len(info["missing"])
            values[key + "_incomplete"] = len({g["start"] for g in info["gaps"]})
            values[key + "_next"] = info["sunday"]
            for row in info["rows"]:
                prefix = key + "_" + row["uid"]
                values[prefix + "_stock"] = None if row["unset"] else row["qty"]
                values[prefix + "_fills"] = row["count"]
        new = []
        for k, value in values.items():
            if k not in entities:
                entities[k] = Metric(k, value)
                new.append(entities[k])
        for k, entity in entities.items():
            entity.update_metric(k in values, values.get(k))
        if new:
            async_add_entities(new)

    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL, update))
    update()


class Metric(SensorEntity):
    _attr_should_poll = False
    _attr_icon = "mdi:pill"

    def __init__(self, key, value):
        self._attr_unique_id = DOMAIN + "_" + key
        self._attr_name = "Medication " + " ".join(
            x[:8] if len(x) == 32 else x for x in key.split("_")
        )
        self._attr_native_value = value

    @callback
    def update_metric(self, active, value):
        self._attr_available = active
        self._attr_native_value = value
        if self.hass and self.entity_id:
            self.async_write_ha_state()
