"""Séance : thème, complément chargé partout et page de connexion assortie.

La connexion elle-même n'est pas modifiée : seule une feuille de style est
ajoutée à la page. En cas de problème, la page d'origine est servie.
"""

import logging
from pathlib import Path
from typing import Any

from aiohttp import web

from homeassistant.components.frontend import add_extra_js_url, remove_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import EVENT_THEMES_UPDATED
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.storage import Store
from homeassistant.util.yaml import load_yaml_dict

from .const import CONF_GESTURES, CONF_IMAGE, DOMAIN, IMAGE_FOLDER, IMAGE_TYPES, LIGHT, VERSION

_LOGGER = logging.getLogger(__name__)

FOLDER = Path(__file__).parent
SCRIPT = f"/seance/seance.js?v={VERSION}"
DATA_THEMES = "frontend_themes"
DEFAULTS = ("frontend_default_theme", "frontend_default_dark_theme")


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Installer le thème, le complément et la page de connexion."""
    data = hass.data.setdefault(DOMAIN, {})
    image = entry.options.get(CONF_IMAGE)
    data["image"] = image

    # Les adresses ne peuvent être créées qu'une fois par démarrage
    if "routes" not in data:
        data["routes"] = True
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig("/seance/login.css", str(FOLDER / "login.css"), False)
            ]
        )
        hass.http.app.router.add_route("GET", "/seance/seance.js", _script)
        hass.http.app.router.add_route("GET", "/seance/image/{name}", _image(hass))
        try:
            page = await hass.async_add_executor_job(_login_page)
            _replace_login(hass, page)
        except Exception:  # noqa: BLE001 - ne jamais bloquer la connexion
            _LOGGER.exception("Page de connexion d'origine conservée")
    data["active"] = True

    add_extra_js_url(hass, SCRIPT)
    entry.async_on_unload(lambda: remove_extra_js_url(hass, SCRIPT))

    themes = await hass.async_add_executor_job(load_yaml_dict, str(FOLDER / "theme.yaml"))
    themes["Séance légère"] = {**themes["Séance"], **LIGHT}
    for theme in themes.values():
        theme["s-version"] = VERSION
        theme["s-gestures"] = entry.options.get(CONF_GESTURES, "normal")
        if image:
            theme["s-image"] = f'url("/seance/image/{image}")'
    saved = await Store(hass, 1, "frontend_theme").async_load()
    _add_themes(hass, entry, themes, saved if isinstance(saved, dict) else {})

    entry.async_on_unload(entry.add_update_listener(_reload))
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Retirer Séance ; la page de connexion redevient celle d'origine."""
    hass.data[DOMAIN]["active"] = False
    return True


async def _reload(hass: HomeAssistant, entry: ConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


@callback
def _add_themes(
    hass: HomeAssistant,
    entry: ConfigEntry,
    themes: dict[str, Any],
    saved: dict[str, Any],
) -> None:
    """Ajouter les thèmes, et les remettre quand Home Assistant les recharge.

    Home Assistant oublie alors un thème par défaut absent des fichiers : on le
    remet aussi, s'il s'agit de Séance.
    """
    defaults = {key: saved.get(key) for key in DEFAULTS}

    @callback
    def add(_event: Event | None = None) -> None:
        current = hass.data.get(DATA_THEMES)
        if current is None:
            return
        if all(current.get(k) is v for k, v in themes.items()):
            defaults.update({key: hass.data.get(key) for key in DEFAULTS})
            return
        current.update(themes)
        for key, name in defaults.items():
            if name in themes and hass.data.get(key) in (None, "default"):
                hass.data[key] = name
        hass.bus.async_fire(EVENT_THEMES_UPDATED)

    @callback
    def remove() -> None:
        current = hass.data.get(DATA_THEMES, {})
        for name, theme in themes.items():
            if current.get(name) is theme:
                del current[name]
        hass.bus.async_fire(EVENT_THEMES_UPDATED)

    add()
    entry.async_on_unload(remove)
    entry.async_on_unload(hass.bus.async_listen(EVENT_THEMES_UPDATED, add))


async def _script(_request: web.Request) -> web.FileResponse:
    """Servir le complément, en demandant de vérifier s'il a changé."""
    return web.FileResponse(
        FOLDER / "seance.js",
        headers={
            "Content-Type": "text/javascript; charset=utf-8",
            "Cache-Control": "no-cache",
        },
    )


def _image(hass: HomeAssistant):
    """Servir l'image choisie, et seulement elle."""

    async def handler(request: web.Request) -> web.StreamResponse:
        name = hass.data[DOMAIN].get("image")
        if not name or request.match_info["name"] != name:
            raise web.HTTPNotFound
        return web.FileResponse(
            hass.config.path(IMAGE_FOLDER, name),
            headers={
                "Content-Type": IMAGE_TYPES[Path(name).suffix],
                "Cache-Control": "public, max-age=2592000",
            },
        )

    return handler


def _login_page() -> str:
    """Lire la page de connexion de Home Assistant."""
    import hass_frontend  # noqa: PLC0415

    page = (Path(hass_frontend.where()) / "authorize.html").read_text("utf-8")
    if "</head>" not in page:
        raise ValueError("page de connexion inattendue")
    return page


def _replace_login(hass: HomeAssistant, page: str) -> None:
    """Ajouter la feuille de style à la page de connexion."""

    async def handler(_request: web.Request) -> web.Response:
        data = hass.data[DOMAIN]
        extra = ""
        if data["active"]:
            extra = f'<link rel="stylesheet" href="/seance/login.css?v={VERSION}">'
            if image := data["image"]:
                extra += f'<style>html{{--s-image:url("/seance/image/{image}")}}</style>'
        return web.Response(
            text=page.replace("</head>", f"{extra}</head>", 1),
            content_type="text/html",
            headers={"Cache-Control": "no-cache"},
        )

    # Home Assistant a déjà créé cette adresse : on change ce qu'elle sert
    routes = [
        route
        for route in hass.http.app.router.routes()
        if route.resource
        and route.resource.canonical == "/auth/authorize"
        and route.method == "GET"
    ]
    if not routes:
        raise LookupError("page de connexion introuvable")
    for route in routes:
        route._handler = handler  # noqa: SLF001
