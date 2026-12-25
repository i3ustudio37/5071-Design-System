#!/usr/bin/env python3
"""Compile one component from src/ and add it to (or replace it in) a bundle.js.

Usage: python3 scripts/add-component.py <esbuild> <bundle.js> navigation/SideNav
"""
import hashlib, json, re, subprocess, sys
from pathlib import Path

esbuild, bundle, comp = sys.argv[1], Path(sys.argv[2]), sys.argv[3]
name, path = comp.split("/")[-1], f"components/{comp}.jsx"
src = (Path(__file__).resolve().parent.parent / "src" / path).read_text()
body = re.sub(r"^import .*\n", "", src, flags=re.M).replace("export function", "function")
body = re.sub(r"<(Icon)\b", r"<__ds_scope.\1", body).replace("</Icon>", "</__ds_scope.Icon>")
js = subprocess.run([esbuild, "--loader=jsx", "--target=es2020"], input=body,
                    capture_output=True, text=True, check=True).stdout
block = (f"// {path}\ntry {{ (() => {{\n{js}Object.assign(__ds_scope, {{ {name} }});\n"
         f'}})(); }} catch (e) {{ __ds_ns.__errors.push({{ path: "{path}", error: String((e && e.message) || e) }}); }}\n\n')
out = bundle.read_text()
out = re.sub(rf"// {re.escape(path)}\ntry .*?\n\}}\)\(\); \}} catch .*?\n\n", "", out, flags=re.S)
head = json.loads(re.match(r"/\* @ds-bundle: (.*?) \*/", out).group(1))
if not any(c["name"] == name for c in head["components"]):
    head["components"].append({"name": name, "sourcePath": path})
head["sourceHashes"][path] = hashlib.sha256(src.encode()).hexdigest()[:12]
rest = out[out.index("*/") + 2:]
rest = rest.replace("// doc-page.js\n", block + "// doc-page.js\n", 1)
line = f"__ds_ns.{name} = __ds_scope.{name};\n"
if line not in rest:
    i = rest.rindex("})();")
    rest = rest[:i] + line + "\n" + rest[i:]
bundle.write_text("/* @ds-bundle: " + json.dumps(head, separators=(",", ":")) + " */" + rest)
print("bundled", name)
