"""Installation et réglages de Séance depuis l'interface."""

from pathlib import Path
import shutil
from typing import Any
from uuid import uuid4

import voluptuous as vol

from homeassistant.components.file_upload import process_uploaded_file
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.selector import (
    BooleanSelector,
    FileSelector,
    FileSelectorConfig,
    SelectSelector,
    SelectSelectorConfig,
    SelectSelectorMode,
)

from .const import (
    CONF_GESTURES,
    CONF_IMAGE,
    CONF_REMOVE,
    DOMAIN,
    GESTURES,
    IMAGE_FOLDER,
)

IMAGE = {vol.Optional(CONF_IMAGE): FileSelector(FileSelectorConfig(accept="image/*"))}


def _kind(path: Path) -> str | None:
    """Reconnaître l'image à son contenu, pas à son nom."""
    with path.open("rb") as file:
        head = file.read(12)
    if head.startswith(b"\xff\xd8\xff"):
        return ".jpg"
    if head.startswith(b"\x89PNG\r\n\x1a\n"):
        return ".png"
    if head[:4] == b"RIFF" and head[8:12] == b"WEBP":
        return ".webp"
    return None


def _clear(hass: HomeAssistant) -> None:
    for old in Path(hass.config.path(IMAGE_FOLDER)).glob("fond-*"):
        old.unlink()


def _save(hass: HomeAssistant, file_id: str) -> str | None:
    """Garder l'image envoyée et retirer la précédente."""
    with process_uploaded_file(hass, file_id) as path:
        if (kind := _kind(path)) is None:
            return None
        folder = Path(hass.config.path(IMAGE_FOLDER))
        folder.mkdir(exist_ok=True)
        _clear(hass)
        name = f"fond-{uuid4().hex[:12]}{kind}"
        shutil.copyfile(path, folder / name)
        return name


class SeanceConfigFlow(ConfigFlow, domain=DOMAIN):
    """Installation."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Proposer une image de fond, facultative."""
        errors = {}
        if user_input is not None:
            options = {}
            if file_id := user_input.get(CONF_IMAGE):
                name = await self.hass.async_add_executor_job(_save, self.hass, file_id)
                if name:
                    options[CONF_IMAGE] = name
                else:
                    errors[CONF_IMAGE] = "format"
            if not errors:
                return self.async_create_entry(title="Séance", data={}, options=options)
        return self.async_show_form(
            step_id="user", data_schema=vol.Schema(IMAGE), errors=errors
        )

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Réglages."""
        return SeanceOptionsFlow()


class SeanceOptionsFlow(OptionsFlow):
    """Changer ou retirer l'image de fond."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Enregistrer le choix."""
        errors = {}
        if user_input is not None:
            options = dict(self.config_entry.options)
            options[CONF_GESTURES] = user_input[CONF_GESTURES]
            if file_id := user_input.get(CONF_IMAGE):
                name = await self.hass.async_add_executor_job(_save, self.hass, file_id)
                if name:
                    options[CONF_IMAGE] = name
                else:
                    errors[CONF_IMAGE] = "format"
            elif user_input.get(CONF_REMOVE):
                options.pop(CONF_IMAGE, None)
                await self.hass.async_add_executor_job(_clear, self.hass)
            if not errors:
                return self.async_create_entry(data=options)
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Required(
                        CONF_GESTURES,
                        default=self.config_entry.options.get(CONF_GESTURES, "normal"),
                    ): SelectSelector(
                        SelectSelectorConfig(
                            options=GESTURES,
                            translation_key="gestures",
                            mode=SelectSelectorMode.LIST,
                        )
                    ),
                    **IMAGE,
                    vol.Optional(CONF_REMOVE, default=False): BooleanSelector(),
                }
            ),
            errors=errors,
        )
