"""Validate distribution of the institutional plugin. No Gmail/Drive operations."""
import json
import re
from pathlib import Path

REPO = Path(__file__).resolve().parents[1]
NAME = "insideout-institucional-social"
SKILLS = {"run-cycle", "collect-pautas", "research-month", "generate-grid",
          "generate-briefings", "curate-history"}

def validate_package(plugin):
    """Check the isolated distributable, including literal shared dependencies."""
    plugin = Path(plugin).resolve()
    errors = []
    try:
        portable = json.loads((plugin / "plugin.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return ["Missing or invalid portable root manifest"]
    if portable.get("$schema") != "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json" or portable.get("name") != NAME:
        errors.append("Invalid portable package identity")
    extension = portable.get("extensions", {}).get("com.openai", {})
    for key in ("apps", "onboardingSkill"):
        target = extension.get(key, "")
        destination = (plugin / target).resolve()
        if not target.startswith("./") or not destination.is_relative_to(plugin) or not destination.is_file():
            errors.append("Invalid portable dependency: " + key)
    target = extension.get("interface", {}).get("logo", "")
    destination = (plugin / target).resolve()
    if not target.startswith("./") or not destination.is_relative_to(plugin) or not destination.is_file():
        errors.append("Invalid portable dependency: logo")
    for relative in ("README.md", "docs/heloisa-pilot-guide.md"):
        doc = plugin / relative
        if doc.is_file():
            text = doc.read_text(encoding="utf-8")
            if portable.get("version", "VERSION_MISSING") not in text:
                errors.append("Outdated user guide version: " + relative)
            if re.search(r"\bcodex\b|\bpowershell\b", text, re.I):
                errors.append("Non-ChatGPT installation instructions: " + relative)
    for path in plugin.rglob("*"):
        if not path.is_file():
            continue
        label = path.relative_to(plugin).as_posix()
        if path.suffix not in {".md", ".json", ".yaml", ".png"}:
            errors.append("Operational artifact inside plugin: " + label)
        if path.suffix not in {".md", ".json", ".yaml"}:
            continue
        text = path.read_text(encoding="utf-8")
        if re.search(r"https://(?:docs|drive)\.google\.com/(?:document|file|spreadsheets)/", text):
            errors.append("Private document URL inside plugin")
        if path.suffix != ".md":
            continue
        links = re.findall(r"\]\(([^)]+)\)", text)
        literals = re.findall(
            r"`((?:\.{1,2}/|references/|assets/|docs/)[^`\n]+\.(?:md|json|yaml|png))(?:#[^`\n]*)?`",
            text,
        )
        for target in dict.fromkeys(links + literals):
            if target.startswith(("https://", "http://", "mailto:", "#")):
                continue
            destination = (path.parent / target.split("#")[0]).resolve()
            if not destination.is_relative_to(plugin):
                errors.append("Reference escapes plugin package: " + label + " -> " + target)
            elif not destination.is_file():
                errors.append("Missing packaged reference: " + label + " -> " + target)
            if path.name == "SKILL.md" and target in links and not destination.is_relative_to(path.parent):
                errors.append("Shared skill reference must use a literal path: " + label + " -> " + target)
    return errors

def validate(repo=None):
    root = Path(repo) if repo is not None else REPO
    plugin = root / "plugins" / NAME
    errors = []
    def load(relative):
        try:
            return json.loads((root / relative).read_text(encoding="utf-8"))
        except (OSError, ValueError):
            errors.append("Invalid or missing JSON: " + relative)
            return {}
    manifest = load(f"plugins/{NAME}/.codex-plugin/plugin.json")
    portable = load(f"plugins/{NAME}/plugin.json")
    extension = portable.get("extensions", {}).get("com.openai", {})
    for key in ("name", "version", "description", "author"):
        if manifest.get(key) != portable.get(key):
            errors.append("Manifest mismatch: " + key)
    if manifest.get("name") != NAME:
        errors.append("Wrong plugin identity")
    for key, value in extension.items():
        if manifest.get(key) != value:
            errors.append("Manifest extension mismatch: " + key)
    if manifest.get("skills") != "./skills/":
        errors.append("Canonical skills path missing")
    if manifest.get("apps") != "./.app.json":
        errors.append("Required connector map missing")
    if manifest.get("onboardingSkill") != "./skills/run-cycle/SKILL.md":
        errors.append("Onboarding must resolve run-cycle")
    apps = load(f"plugins/{NAME}/.app.json").get("apps", {})
    expected = {"gmail": "connector_2128aebfecb84f64a069897515042a44",
                "google-drive": "connector_5f3c8c41a1e54ad7a76272c89e2554fa"}
    if set(apps) != set(expected) or any(
        apps.get(k, {}).get("id") != value or
        apps.get(k, {}).get("required") is not True
        for k, value in expected.items()
    ):
        errors.append("Both official Gmail and Drive mappings must be required")
    found = {p.parent.name for p in (plugin / "skills").glob("*/SKILL.md")}
    if found != SKILLS:
        errors.append("Exactly six canonical skills are required")
    for skill in SKILLS:
        path = plugin / "skills" / skill / "SKILL.md"
        if not path.exists():
            continue
        text = path.read_text(encoding="utf-8")
        match = re.match(r"^---\n(.*?)\n---", text, re.S)
        if not match or not re.search(r"^name: " + re.escape(skill) + r"$", match[1], re.M) or not re.search(r"^description: .+", match[1], re.M):
            errors.append("Invalid frontmatter: " + skill)
        if len(text.splitlines()) >= 500:
            errors.append("Skill exceeds line budget: " + skill)
        if not list((path.parent / "evals").glob("*.md")):
            errors.append("Missing behavioral eval: " + skill)
    errors.extend(validate_package(plugin))
    catalog = load(".agents/plugins/marketplace.json")
    entries = [p for p in catalog.get("plugins", []) if p.get("name") == NAME]
    if len(entries) != 1:
        errors.append("Catalog entry must be unique")
    else:
        if entries[0].get("source") != {"source": "local", "path": "./plugins/" + NAME}:
            errors.append("Wrong catalog source")
        if entries[0].get("policy", {}).get("authentication") != "ON_USE":
            errors.append("Authentication must be on use")
    index = load(".agent-smith/index.json")
    components = index.get("components", [])
    ids = [c.get("id") for c in components]
    if len(ids) != len(set(ids)):
        errors.append("Duplicate inventory identity")
    for skill in SKILLS:
        key = f"skill:{NAME}:{skill}"
        matches = [c for c in components if c.get("id") == key]
        if len(matches) != 1 or matches[0].get("canonicalPath") != f"plugins/{NAME}/skills/{skill}/SKILL.md":
            errors.append("Inventory mismatch: " + skill)
        if len([a for a in index.get("adapters", []) if a.get("componentId") == key]) != 1:
            errors.append("Adapter missing: " + skill)
    marketplace_plugins = [p for m in index.get("marketplaces", []) for p in m.get("plugins", []) if p.get("name") == NAME]
    if len(marketplace_plugins) != 1:
        errors.append("Inventory marketplace entry must be unique")
    if NAME not in (root / "README.md").read_text(encoding="utf-8"):
        errors.append("README distribution instructions missing")
    return errors

if __name__ == "__main__":
    failures = validate()
    for failure in failures:
        print(failure)
    print("Institutional distribution: " + ("FAILED" if failures else "OK"))
    raise SystemExit(bool(failures))
