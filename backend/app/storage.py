import json
import logging
from pathlib import Path
from typing import Any

LOGGER = logging.getLogger(__name__)


class JsonStore:
    def __init__(self, file_path: Path):
        self.file_path = file_path
        self.file_path.parent.mkdir(parents=True, exist_ok=True)
        if not self.file_path.exists():
            self._write([])

    def read(self) -> list[dict[str, Any]]:
        try:
            with self.file_path.open("r", encoding="utf-8") as file:
                data = json.load(file)
                if isinstance(data, list):
                    return data
        except json.JSONDecodeError:
            LOGGER.warning("Lead store was not valid JSON. Resetting file: %s", self.file_path)
        except FileNotFoundError:
            LOGGER.info("Lead store missing. Creating file: %s", self.file_path)

        self._write([])
        return []

    def append(self, item: dict[str, Any]) -> None:
        items = self.read()
        items.append(item)
        self._write(items)

    def _write(self, payload: list[dict[str, Any]]) -> None:
        with self.file_path.open("w", encoding="utf-8") as file:
            json.dump(payload, file, ensure_ascii=True, indent=2, default=str)
