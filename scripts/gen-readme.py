#!/usr/bin/env python3
"""Generate README.md: a specimen-wall hero, the 21 categories and one <details> list of all terms (English),
built from the site's own EN data. The wall image lives in assets/readme/.

Sources (the same files build.sh concatenates into index.html):
  src/v3/gen/03-data.js      categories c1-c13 and their terms
  src/v3/gen/13-data-v2.js   categories c14-c21 and their terms
  src/v3/gen/i18n-dict.js    translation dictionary; index 0 of each entry is English

Term names are HTML-escaped for the raw-HTML blocks. Requires node.
"""
import json
import os
import re
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LIVE = "https://awesome-uiux-glossary.vercel.app"

DUMP_JS = r"""
const fs = require("fs"), path = require("path");
const S = path.join(process.argv[1], "src");
// v4 dictionary (EN at index 0) includes the strings added by the v4 build steps; fall back to v3 if it is missing.
const dictPath = fs.existsSync(path.join(S, "v4/gen/i18n-dict.js")) ? path.join(S, "v4/gen/i18n-dict.js") : path.join(S, "v3/gen/i18n-dict.js");
eval(fs.readFileSync(dictPath, "utf8").replace("const I18N", "global.I18N"));
global.Tx = (i, ...a) => { let s = I18N[i][0].replace(/<\/?(span)( class="nowrap")?>/g, ""); a.forEach((v, k) => s = s.split("{" + k + "}").join(v)); return s; };
eval(fs.readFileSync(path.join(S, "v3/gen/03-data.js"), "utf8").replace(/^const (ABBRS|CATS|TERMS)/gm, "global.$1"));
eval(fs.readFileSync(path.join(S, "v3/gen/13-data-v2.js"), "utf8").replace(/^const E1/m, "global.E1"));
const out = {
  cats: CATS.map(c => ({ id: c.id, en: c.en, desc: c.desc })),
  terms: TERMS.map(t => ({ id: t.id, cat: t.cat, en: t.en, desc: t.desc, ex: t.ex })),
};
process.stdout.write(JSON.stringify(out));
"""


def main():
    data = json.loads(subprocess.run(["node", "-e", DUMP_JS, ROOT], check=True,
                                     capture_output=True, text=True).stdout)
    cats, terms = data["cats"], data["terms"]
    by_cat = {c["id"]: [t for t in terms if t["cat"] == c["id"]] for c in cats}
    assert len(cats) == 21, len(cats)
    assert len(terms) == 152, len(terms)
    assert sum(len(v) for v in by_cat.values()) == len(terms), "term with unknown category"

    def esc(text):
        """Escape text used inside the README's raw HTML (tables, <details>)."""
        import html
        return html.escape(re.sub(r"<[^>]+>", "", text).strip(), quote=True)

    L = []
    L.append("# awesome-uiux-glossary")
    L.append("")
    L.append(f"{len(terms)} terms. {len(cats)} categories. A live demo for every one.")
    L.append("")
    L.append(f"**[Open the live glossary →]({LIVE})**")
    L.append("")
    L.append(f'<a href="{LIVE}"><img src="./assets/readme/wall.png" width="100%" '
             f'alt="A wall of 24 demos from the glossary: coyote time, frame pacing, finite-state machines, '
             f'bento grids, glassmorphism, gradients, halftone, liquid glass and more."></a>')
    L.append("")
    L.append("## Categories")
    L.append("")
    # Two columns, filled top to bottom: 01-11 on the left, 12-21 on the right.
    per = -(-len(cats) // 2)
    cols = [cats[:per], cats[per:]]
    L.append("<table>")
    L.append("<tr>")
    for col in cols:
        L.append('<td valign="top">')
        rows = []
        for c in col:
            i = cats.index(c) + 1
            n = len(by_cat[c["id"]])
            rows.append(f'<code>{i:02d}</code>&ensp;<a href="{LIVE}/#{c["id"]}">{esc(c["en"])}</a>&ensp;<code>{n}</code>')
        L.append("<br>\n".join(rows))
        L.append("</td>")
    L.append("</tr>")
    L.append("</table>")
    L.append("")
    L.append("<details>")
    L.append(f"<summary><b>All {len(terms)} terms</b>, A to Z</summary>")
    L.append("")
    import unicodedata
    def sort_key(t):
        name = re.sub(r"<[^>]+>", "", t["en"]).strip().lower()
        return unicodedata.normalize("NFKD", name)
    for t in sorted(terms, key=sort_key):
        L.append(f'- [{esc(t["en"])}]({LIVE}/#t-{t["id"]})')
    L.append("")
    L.append("</details>")
    L.append("")
    L.append("## Credits")
    L.append("")
    L.append("Term lists from "
             "[@JaceSpidoodle](https://x.com/JaceSpidoodle/status/2129396769113112592), "
             "[@poteto](https://x.com/poteto/status/2128224903812006072) and "
             "[@ethan11O1](https://x.com/ethan11o1/status/2130059780110631015) on X. "
             "[MIT](LICENSE) © 2026 jassonbla")
    L.append("")
    with open(os.path.join(ROOT, "README.md"), "w", encoding="utf8") as f:
        f.write("\n".join(L))
    print(f"README.md: {len(cats)} categories, {len(terms)} terms, {len(L)} lines")


if __name__ == "__main__":
    main()
