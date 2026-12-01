"""Validate the Mailing distribution graph without touching operational data."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
P=ROOT/"plugins"/"insideout-mailing"
def validate():
 errors=[]
 shared=P/"references/_shared"
 schema=json.loads((shared/"workbook-schema.json").read_text(encoding="utf-8"))
 expected={"gerir-contatos","montar-listas","gerir-historico"}
 paths=list((P/"skills").glob("*/SKILL.md"))
 if {p.parent.name for p in paths}!=expected:errors.append("Expected exactly three permanent skills")
 legacy=schema["compatibility"]["legacySchemas"]
 schema_files={schema["schemaVersion"]:"workbook-schema.json", **legacy}
 if schema["schemaVersion"]!="2.7" or set(schema_files)!=set(schema["compatibility"]["supportedVersions"]):
  errors.append("Invalid central schema compatibility")
 for version,filename in schema_files.items():
  data=json.loads((shared/filename).read_text(encoding="utf-8"))
  sheets=data["sheets"]
  if data["schemaVersion"]!=version:errors.append(f"Unexpected schema version: {filename}")
  for name,cols in sheets.items():
   if len(cols)!=len(set(cols)) or not all(cols):errors.append(f"Invalid headers: {filename}: {name}")
  for field,opts in data["selections"].items():
   sheet,col=field.split(".",1)
   if col not in sheets.get(sheet,[]) or len(opts)!=len(set(opts)):errors.append(f"Invalid selection: {filename}: {field}")
  for sheet,keys in data["keys"].items():
   if not set(keys)<=set(sheets.get(sheet,[])):errors.append(f"Invalid key: {filename}: {sheet}")
  for source,field,target,key in data["references"]:
   if field not in sheets.get(source,[]) or key not in sheets.get(target,[]):errors.append(f"Invalid relationship: {filename}")
 action=json.loads((shared/"action-workbook-schema.json").read_text(encoding="utf-8"))
 sheet,field=action["centralLinkField"].split(".",1)
 if field not in schema["sheets"].get(sheet,[]) or action["contactKey"] not in schema["keys"]["Contatos"]:
  errors.append("Invalid action workbook link or contact key")
 if not action["separateFilesByAudience"] or not action["deliveryProfiles"]["Cliente"]["excludePrivateContactData"]:
  errors.append("Invalid delivery profiles")
 for path in paths:
  text=path.read_text(encoding="utf-8")
  if not text.startswith("---\nname: "+path.parent.name+"\ndescription: "):errors.append("Invalid frontmatter: "+path.parent.name)
  if len(text.splitlines())>=500:errors.append("Oversized skill")
  if not (path.parent/"agents/openai.yaml").is_file():errors.append("Missing UI metadata")
  if len(list((path.parent/"evals").glob("*.md")))<4:errors.append("Missing behavioral scenarios")
  for ref in re.findall(r"`([^\n`]+\.(?:md|json))`",text):
   resolved=(path.parent/ref).resolve()
   if not resolved.is_relative_to(P.resolve()) or not resolved.is_file():errors.append("Broken reference: "+ref)
 for path in P.rglob("*"):
  if path.is_file() and path.suffix not in {".md",".json",".yaml"}:errors.append("Executable/operational asset inside package")
 manifest=json.loads((P/".codex-plugin/plugin.json").read_text(encoding="utf-8"))
 if manifest["name"]!=P.name or manifest["version"]!="0.9.2" or manifest["skills"]!="./skills/":errors.append("Invalid manifest")
 catalog=json.loads((ROOT/".agents/plugins/marketplace.json").read_text(encoding="utf-8"))
 entries=[p for p in catalog["plugins"] if p["name"]==P.name]
 if len(entries)!=1 or entries[0]["source"]["path"]!="./plugins/"+P.name:errors.append("Invalid marketplace entry")
 index=json.loads((ROOT/".agent-smith/index.json").read_text(encoding="utf-8"))
 cs=[c for c in index["components"] if c.get("plugin")==P.name]
 if {c["name"] for c in cs}!=expected:errors.append("Index mismatch")
 for c in cs:
  adapters=[a for a in index["adapters"] if a["componentId"]==c["id"]]
  if len(adapters)!=1 or adapters[0]["path"]!=c["canonicalPath"]:errors.append("Adapter mismatch")
 return errors
if __name__=="__main__":
 errors=validate();print(json.dumps({"ok":not errors,"errors":errors},ensure_ascii=False,indent=2));raise SystemExit(bool(errors))
