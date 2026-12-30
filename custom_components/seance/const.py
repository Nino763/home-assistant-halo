"""Séance constants."""

DOMAIN = "seance"
VERSION = "1.5.2"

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
