"""Halo constants."""

DOMAIN = "halo"
VERSION = "2.0.0"

CONF_IMAGE = "image"
CONF_REMOVE = "remove"
CONF_GESTURES = "gestures"
GESTURES = ["low", "normal", "high", "off"]

# Background image folder, inside the Home Assistant configuration
IMAGE_FOLDER = "halo"
IMAGE_TYPES = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
}
