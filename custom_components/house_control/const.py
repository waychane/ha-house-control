"""Constants for the House Control Home Assistant integration."""

DOMAIN = "house_control"
VERSION = "0.4.5"
SCHEMA_VERSION = "1.0"
STORAGE_VERSION = 1
STORAGE_KEY = "house_control.plans"

FRONTEND_URL = "/house_control_static"
FRONTEND_FILE = "ha-house-control.js"
PANEL_FILE = "ha-house-control-panel.js"
PANEL_URL_PATH = "house-control"
PANEL_TITLE = "House Control"
PANEL_ICON = "mdi:floor-plan"

EVENT_PLAN_UPDATED = "house_control_plan_updated"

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
