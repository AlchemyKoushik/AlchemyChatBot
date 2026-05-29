import json
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"
LEADS_FILE = DATA_DIR / "leads.json"
CHATBOT_CONFIG_FILE = DATA_DIR / "chatbot_config.json"


def load_chatbot_config() -> dict:
    with CHATBOT_CONFIG_FILE.open("r", encoding="utf-8") as file:
        return json.load(file)
