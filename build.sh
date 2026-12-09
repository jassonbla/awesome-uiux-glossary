#!/bin/sh
# Rebuild index.html (EN | KO | CN toggle, Sources section) from src/.
# Requires: sh, python3, node (node is only used for a syntax check).
set -e
cd "$(dirname "$0")"
S=src
mkdir -p $S/v4/gen
for f in $S/v3/gen/*.js; do cp -p "$f" "$S/v4/gen/$(basename "$f")"; done   # fresh copy so the patches below are never applied twice
python3 $S/v4/build_dict_v4.py    # adds Chinese as the 3rd language in the dictionary
python3 $S/v4/patch_names_v4.py   # Chinese names for the 81 terms / 10 categories that had none
python3 $S/v4/patch_core_v4.py    # drop the repeated "DEMO" label; localize abbreviation expansions
python3 $S/v4/langfix/spec.py     # localize decorative English specimen text in demos
python3 $S/v4/langfix/gloss.py    # drop English glosses / English category labels in KO and CN text
python3 $S/v4/rem_inline.py       # inline font-size px -> rem so demo text follows the browser font size
G=$S/v4/gen
{
  sed '$d' $S/base/01-head.html | sed -e 's#<html lang="ko">#<html lang="en">#' -e 's#<title>.*</title>#<title>UI/UX Glossary</title>#'
  cat $S/v2/00-extra.css $S/v4/00-extra-v4.css $S/v4/01-fixes.css $S/v4/03-deepeval.css
  echo '</head>'
  cat $S/v4/02-body.html
  echo '<script>'
  cat $G/i18n-dict.js $S/v4/00-i18n.js
  cat $G/03-data.js $G/04-core.js $G/05-demos-c1.js $G/06-demos-c2c3.js $G/07-demos-c4.js $G/08-demos-c5c6.js $G/09-demos-c7c9.js $G/10-demos-c12c13.js
  cat $G/13-data-v2.js $S/v2/14-core-v2.js $G/15-demos-c14.js $G/16-demos-c15.js $G/17-demos-c16.js $G/18-demos-c17.js $G/19-demos-c18.js $G/20-demos-c19.js $G/21-demos-c20.js $G/22-demos-c21.js
  cat $S/v4/11-init.js
  cat $S/v4/23-analytics.js
  echo '</script>'
  cat $S/base/12-tail.html
} > index.html
for f in $S/v4/*.js $G/*.js; do node --check "$f"; done
ls -l index.html
sha256sum index.html
