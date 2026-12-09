# awesome-uiux-glossary

An interactive, self-contained, single-file HTML glossary of 151 UI/UX and interaction terms across 21 categories, each with a live demo.

Despite the name, this is an interactive glossary rather than a typical awesome link list.

## Features

- EN | KO | CN language toggle in the top-right corner. English is the default, and your choice is remembered in the browser.
- Zero external dependencies: no CDN, no web fonts, no network requests.
- Works offline. Just open the file.
- Light and dark modes.
- Respects the `prefers-reduced-motion` setting.

## Usage

Open `index.html` in any modern browser, or visit the live site.

Live: coming soon

## Build

`index.html` is assembled from the files in `src/` by `build.sh`:

```sh
./build.sh
```

The script needs `sh` and `python3`. It also runs `node --check` on the generated JavaScript as a syntax check. It writes `src/v4/gen/` (a generated folder, not committed) and then rebuilds `index.html`. The rebuilt file is byte-identical to the committed one.

Layout of `src/`:

- `base/`: page head (styles) and tail from the first version
- `v2/`: extra styles and core logic added with categories 14 to 21
- `v3/gen/`: bilingual (EN/KO) data, core and demo scripts
- `v4/`: trilingual runtime, Chinese translations (`cn/`), Chinese term names (`names-cn.json`) and the Python patch scripts

## Credits

The term lists come from these posts on X:

- [@JaceSpidoodle](https://x.com/JaceSpidoodle/status/2129396769113112592): Chinese term list
- [lauren (@poteto)](https://x.com/poteto/status/2128224903812006072): "learn new words" list
- [@ethan11O1](https://x.com/ethan11o1/status/2130059780110631015): "85 Vibe Coding terms"

## License

[MIT](LICENSE) © 2026 jassonbla
