"""Distribution regression tests; never send mail or write cloud documents."""
import importlib.util
import json
from pathlib import Path
import shutil
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("institutional_validator", ROOT / "scripts/validate_institucional_skills.py")
validator = importlib.util.module_from_spec(spec)
spec.loader.exec_module(validator)

class Distribution(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        self.plugin = self.root / "plugins/insideout-institucional-social"
        shutil.copytree(ROOT / "plugins/insideout-institucional-social", self.plugin)
        for name in (".agents/plugins/marketplace.json", ".agent-smith/index.json",
                     "README.md"):
            target = self.root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, target)

    def edit(self, relative, change):
        path = self.root / relative
        data = json.loads(path.read_text(encoding="utf-8"))
        change(data)
        path.write_text(json.dumps(data), encoding="utf-8")

    def test_complete_distribution_passes(self):
        self.assertEqual(validator.validate(self.root), [])

    def test_isolated_plugin_resolves_without_repository(self):
        with tempfile.TemporaryDirectory() as folder:
            isolated = Path(folder) / "plugin"
            shutil.copytree(self.plugin, isolated)
            self.assertEqual(validator.validate_package(isolated), [])

    def test_repository_file_cannot_satisfy_packaged_link(self):
        (self.plugin / "README.md").write_text(
            "[Guide](../../README.md)", encoding="utf-8")
        self.assertTrue(any("Reference escapes plugin package" in error
                            for error in validator.validate(self.root)))

    def test_missing_literal_shared_dependency_is_rejected(self):
        (self.plugin / "references/operation.md").unlink()
        self.assertTrue(any("Missing packaged reference" in error and
                            "../../references/operation.md" in error
                            for error in validator.validate(self.root)))

    def test_literal_dependency_cannot_escape_plugin(self):
        path = self.plugin / "skills/run-cycle/SKILL.md"
        with path.open("a", encoding="utf-8") as file:
            file.write("\nRead `../../../../README.md`.\n")
        self.assertTrue(any("Reference escapes plugin package" in error
                            for error in validator.validate(self.root)))

    def test_markdown_shared_dependency_is_rejected(self):
        path = self.plugin / "skills/run-cycle/SKILL.md"
        with path.open("a", encoding="utf-8") as file:
            file.write("\nRead [operation](../../references/operation.md).\n")
        self.assertTrue(any("Shared skill reference must use a literal path" in error
                            for error in validator.validate(self.root)))

    def test_missing_packaged_pilot_guide_is_rejected(self):
        (self.plugin / "docs/heloisa-pilot-guide.md").unlink()
        self.assertTrue(any("Missing packaged reference" in error and
                            "docs/heloisa-pilot-guide.md" in error
                            for error in validator.validate(self.root)))

    def test_missing_drive_mapping_fails(self):
        self.edit("plugins/insideout-institucional-social/.app.json",
                  lambda d: d["apps"].pop("google-drive"))
        self.assertIn("Both official Gmail and Drive mappings must be required", validator.validate(self.root))

    def test_install_time_authentication_is_rejected(self):
        self.edit(".agents/plugins/marketplace.json",
                  lambda d: next(p for p in d["plugins"] if p["name"] == validator.NAME)["policy"].update(authentication="ON_INSTALL"))
        self.assertIn("Authentication must be on use", validator.validate(self.root))

    def test_catalog_duplicates_are_rejected(self):
        self.edit(".agents/plugins/marketplace.json",
                  lambda d: d["plugins"].append(next(p.copy() for p in d["plugins"] if p["name"] == validator.NAME)))
        self.assertIn("Catalog entry must be unique", validator.validate(self.root))

    def test_portable_and_compatibility_versions_cannot_drift(self):
        self.edit("plugins/insideout-institucional-social/plugin.json",
                  lambda d: d.update(version="9.9.9"))
        self.assertIn("Manifest mismatch: version", validator.validate(self.root))

    def test_missing_eval_is_rejected(self):
        folder = self.plugin / "skills/generate-grid/evals"
        for path in folder.glob("*.md"):
            path.unlink()
        self.assertIn("Missing behavioral eval: generate-grid", validator.validate(self.root))

    def test_private_document_reference_is_rejected(self):
        (self.plugin / "references/private-reference.md").write_text(
            "https://docs.google.com/document/d/fixture-private-id/edit", encoding="utf-8")
        self.assertIn("Private document URL inside plugin", validator.validate(self.root))

    def test_operational_artifacts_are_rejected(self):
        (self.plugin / "messages.eml").write_text("Fixture only", encoding="utf-8")
        self.assertTrue(any("Operational artifact" in e for e in validator.validate(self.root)))

    def test_missing_inventory_skill_is_rejected(self):
        self.edit(".agent-smith/index.json",
                  lambda d: d.update(components=[c for c in d["components"] if c.get("id") != "skill:insideout-institucional-social:generate-grid"]))
        self.assertIn("Inventory mismatch: generate-grid", validator.validate(self.root))

if __name__ == "__main__":
    unittest.main()
