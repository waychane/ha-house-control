"""Constants for the House Control Home Assistant integration."""

DOMAIN = "house_control"
SCHEMA_VERSION = "1.0"
STORAGE_VERSION = 1
STORAGE_KEY = "house_control.plans"

LLM_API_ID = "house_control"
LLM_API_NAME = "House Control 3D Floor Plan"

MAX_FILE_BYTES = 2 * 1024 * 1024
MAX_FLOORS = 10
MAX_ROOMS = 200
MAX_WALLS = 1200
MAX_OPENINGS = 500
MAX_FURNITURE = 1000
MAX_REVISIONS_PER_PLAN = 30
MAX_UNDO_PER_PLAN = 20
