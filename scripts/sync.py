#!/usr/bin/env python3
"""Rebuild this repository from an export of the live design system.

Usage: python3 scripts/sync.py <folder holding the live page's project/ files>

Replaces everything that comes from the page. Leaves src/, scripts/,
site/, index.html, styles.css and .gitignore alone.
"""
import json, re, shutil, sys
from pathlib import Path

repo = Path(__file__).resolve().parent.parent
live = Path(sys.argv[1]).resolve()
tokens = json.loads((live / "tokens.json").read_text())
for need in ("README.md", "components/bundle.js", "components/bundle.css"):
    if not (live / need).is_file():
        sys.exit(f"incomplete export: {need} is missing; nothing changed")

KEEP = {".git", ".gitignore", "src", "scripts", "styles.css",
        "index.html", "site", ".nojekyll"}
for p in repo.iterdir():
    if p.name not in KEEP:
        shutil.rmtree(p) if p.is_dir() else p.unlink()
for p in live.iterdir():
    if p.name in KEEP or p.name in ("api", "manifest.json", "tokens.css"):
        continue
    (shutil.copytree if p.is_dir() else shutil.copy)(p, repo / p.name)

# README: how to use the repository, then the brand book from the page
header = (repo / "scripts/readme-header.md").read_text()
(repo / "README.md").write_text(header + (live / "README.md").read_text())

# Previews: the live page loads these for each preview; a plain file must do it itself
HEAD = '<link rel="stylesheet" href="../../styles.css">\n'
CDN = "https://cdn.jsdelivr.net/npm/"
JS = (f'<script src="{CDN}react@18.3.1/umd/react.production.min.js"></script>\n'
      f'<script src="{CDN}react-dom@18.3.1/umd/react-dom.production.min.js"></script>\n'
      '<script src="../bundle.js"></script>\n')
for p in (repo / "components").glob("*/preview.html"):
    s = p.read_text()
    s = s.replace("<style>", HEAD + "<style>", 1)
    p.write_text(s.replace("<script>", JS + "<script>", 1))

# Component list for the website
comps = []
for p in sorted((repo / "components").glob("*/preview.html")):
    name, first = p.parent.name, p.read_text().split("\n", 1)[0]
    if name == "Cover":
        continue
    group = re.search(r'group="([^"]*)"', first)
    height = re.search(r"height=(\d+)", first)
    comps.append({"name": name, "group": group.group(1) if group else "Other",
                  "height": int(height.group(1)) if height else 120,
                  "guide": (p.parent / "README.md").is_file()})
(repo / "site/components.json").write_text(json.dumps(comps, indent=1) + "\n")

# tokens.css
ref = lambda v: re.sub(r"\{([^}]+)\}", r"var(--\1)", str(v))
themes = [t["id"] for t in tokens["color"]["themes"]]
themed = tokens["color"]["tokens"] + tokens.get("shadow", {}).get("tokens", [])
out = ["/* 5071 Design System — generated from tokens.json */"]
for i, theme in enumerate(themes):
    out.append((":root, " if i == 0 else "") + f'[data-theme="{theme}"] {{')
    for t in themed:
        v = t["value"] if isinstance(t["value"], dict) else {themes[0]: t["value"]}
        if theme in v:
            out.append(f"  --{t['name']}: {ref(v[theme])};")
        elif i and "{" in str(v.get(themes[0], "")):
            out.append(f"  --{t['name']}: {ref(v[themes[0]])};")
    out.append("}")
out.append(":root {")
for fam, body in tokens.items():
    if fam in ("color", "shadow", "type") or not isinstance(body, dict):
        continue
    for t in body.get("tokens", []):
        v = t["value"]
        out.append(f"  --{t['name']}: {v if not isinstance(v, dict) else v[themes[0]]};")
for k, v in tokens["type"]["families"].items():
    out.append(f"  --font-{k}: {v};")
out.append("}")
CSS = {"fontSize": "font-size", "lineHeight": "line-height", "fontWeight": "font-weight",
       "letterSpacing": "letter-spacing", "fontStyle": "font-style"}
for g in tokens["type"]["groups"]:
    for s in g["styles"]:
        d = [f"font-family: var(--font-{s.get('family', g['family'])})"]
        d += [f"{css}: {s[k]}" for k, css in CSS.items() if k in s]
        out.append(f".{s['name']} {{ {'; '.join(d)}; }}")
(repo / "tokens.css").write_text("\n".join(out) + "\n")
print(f"synced: {len(tokens['color']['tokens'])} colors, "
      f"{len(list((repo / 'components').glob('*/preview.html')))} previews")
