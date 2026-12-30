"""Séance constants."""

DOMAIN = "seance"
VERSION = "1.5.1"

CONF_IMAGE = "image"
CONF_REMOVE = "remove"
CONF_GESTURES = "gestures"
GESTURES = ["low", "normal", "high", "off"]

# Background image folder, inside the Home Assistant configuration
IMAGE_FOLDER = "seance"
IMAGE_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
}

# "Séance légère": same theme without blur, for slow devices
LIGHT = {
    "card-mod-theme": "Séance légère",
    "s-glass": "rgba(34, 34, 37, .94)",
    "s-glass-strong": "rgba(28, 28, 30, .99)",
    "s-glass-filter": "none",
    "s-glass-filter-strong": "none",
}
