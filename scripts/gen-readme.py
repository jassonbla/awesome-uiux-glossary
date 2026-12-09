#!/usr/bin/env python3
"""Generate README.md: the full English glossary, built from the site's own EN data.

Sources (the same files build.sh concatenates into index.html):
  src/v3/gen/03-data.js      categories c1-c13 and their terms
  src/v3/gen/13-data-v2.js   categories c14-c21 and their terms
  src/v3/gen/i18n-dict.js    translation dictionary; index 0 of each entry is English

Definitions and "In the UI" examples are copied verbatim. Inline HTML in the data
(<code>, <em>, <kbd>) is valid Markdown and is kept as is. Requires node.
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
eval(fs.readFileSync(path.join(S, "v3/gen/i18n-dict.js"), "utf8").replace("const I18N", "global.I18N"));
global.Tx = (i, ...a) => { let s = I18N[i][0]; a.forEach((v, k) => s = s.split("{" + k + "}").join(v)); return s; };
eval(fs.readFileSync(path.join(S, "v3/gen/03-data.js"), "utf8").replace(/^const (ABBRS|CATS|TERMS)/gm, "global.$1"));
eval(fs.readFileSync(path.join(S, "v3/gen/13-data-v2.js"), "utf8").replace(/^const E1/m, "global.E1"));
const out = {
  cats: CATS.map(c => ({ id: c.id, en: c.en, desc: c.desc })),
  terms: TERMS.map(t => ({ id: t.id, cat: t.cat, en: t.en, desc: t.desc, ex: t.ex })),
};
process.stdout.write(JSON.stringify(out));
"""


def gh_slug(text):
    """GitHub heading anchor: lowercase, drop punctuation, spaces to hyphens."""
    text = re.sub(r"<[^>]+>", "", text).strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return text.replace(" ", "-")


def main():
    data = json.loads(subprocess.run(["node", "-e", DUMP_JS, ROOT], check=True,
                                     capture_output=True, text=True).stdout)
    cats, terms = data["cats"], data["terms"]
    by_cat = {c["id"]: [t for t in terms if t["cat"] == c["id"]] for c in cats}
    assert len(cats) == 21, len(cats)
    assert len(terms) == 151, len(terms)
    assert sum(len(v) for v in by_cat.values()) == len(terms), "term with unknown category"

    used = {}

    def anchor(heading):
        s = gh_slug(heading)
        n = used.get(s, 0)
        used[s] = n + 1
        return s if n == 0 else f"{s}-{n}"

    # GitHub assigns anchors to every heading in document order.
    cat_anchor = {c["id"]: anchor(c["en"]) for c in cats}

    L = []
    L.append("# awesome-uiux-glossary")
    L.append("")
    L.append("An interactive, self-contained, single-file HTML glossary of 151 UI/UX and interaction "
             "terms across 21 categories, each with a live demo.")
    L.append("")
    L.append("Despite the name, this is an interactive glossary rather than a typical awesome link list.")
    L.append("")
    L.append(f"Live: [{LIVE}]({LIVE}) (interactive demos for every term, in English, Korean and Chinese)")
    L.append("")
    L.append("This README holds the full glossary in English, so you can read every term and definition here.")
    L.append("")
    L.append("## Contents")
    L.append("")
    anchor("Contents")
    for i, c in enumerate(cats, 1):
        n = len(by_cat[c["id"]])
        L.append(f"{i}. [{c['en']}](#{cat_anchor[c['id']]}) ({n} {'term' if n == 1 else 'terms'})")
    L.append("")

    for c in cats:
        L.append(f"## {c['en']}")
        L.append("")
        if c["desc"]:
            L.append(c["desc"])
            L.append("")
        for t in by_cat[c["id"]]:
            L.append(f"### {t['en']}")
            L.append("")
            L.append(t["desc"])
            L.append("")
            if t["ex"]:
                L.append(f"**In the UI:** {t['ex']}")
                L.append("")

    L.append("## Credits")
    L.append("")
    L.append("The term lists come from these posts on X:")
    L.append("")
    L.append("- [@JaceSpidoodle](https://x.com/JaceSpidoodle/status/2129396769113112592): Chinese term list")
    L.append("- [@poteto](https://x.com/poteto/status/2128224903812006072): \"learn new words\" list")
    L.append("- [@ethan11O1](https://x.com/ethan11o1/status/2130059780110631015): \"85 Vibe Coding terms\"")
    L.append("")
    L.append("## License")
    L.append("")
    L.append("[MIT](LICENSE) © 2026 jassonbla")
    L.append("")
    with open(os.path.join(ROOT, "README.md"), "w", encoding="utf8") as f:
        f.write("\n".join(L))
    print(f"README.md: {len(cats)} categories, {len(terms)} terms")


if __name__ == "__main__":
    main()
