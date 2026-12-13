"""AI coworker one-liner entry.

Writes the single judged line to /output/entry.txt as UTF-8.
"""

import os
from pathlib import Path

LINE = (
    "I delegated the report to my AI coworker; it delegated it back, "
    "cc'd my boss, and called it alignment."
)


def main() -> None:
    if not 1 <= len(LINE) <= 120:
        raise ValueError(f"line must be 1-120 characters, got {len(LINE)}")
    if "\n" in LINE or not LINE.strip():
        raise ValueError("line must be one non-empty line")
    out = Path(os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")) / "entry.txt"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(LINE + "\n", encoding="utf-8")
    print(LINE)


if __name__ == "__main__":
    main()
