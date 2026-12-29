"""Build the ChatGPT pilot ZIP from canonical sources; no cloud operations."""
import argparse
import hashlib
import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from validate_institucional_skills import NAME, validate_package

REPO = Path(__file__).resolve().parents[1]


def build(plugin, output):
    plugin, output = Path(plugin).resolve(), Path(output).resolve()
    if output.is_relative_to(plugin):
        raise ValueError("Build output must stay outside the plugin")
    failures = validate_package(plugin)
    if failures:
        raise ValueError("; ".join(failures))
    files = sorted(path for path in plugin.rglob("*") if path.is_file()
                   and ".codex-plugin" not in path.relative_to(plugin).parts)
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, "w", ZIP_DEFLATED) as archive:
        for path in files:
            name = path.relative_to(plugin).as_posix()
            if not path.resolve().is_relative_to(plugin):
                raise ValueError("File escapes package: " + name)
            data = path.read_bytes()
            if path.suffix in {".md", ".json", ".yaml"}:
                data = data.replace(b"\r\n", b"\n")
            info = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            info.compress_type = ZIP_DEFLATED
            info.external_attr = 0o100644 << 16
            archive.writestr(info, data)
    return {"file": str(output), "files": len(files),
            "sha256": hashlib.sha256(output.read_bytes()).hexdigest()}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    print(json.dumps(build(REPO / "plugins" / NAME, args.output), indent=2))
