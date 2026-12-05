# Illustrated Library — v2.1.7

The six curated themes keep the existing theme keys for saved templates, archives and preferences.

| Key | Theme | Direction |
|---|---|---|
| wrapped | Illustrated Pop | Warm yellow, lavender and pink; bold display type and colorful hand-bound book motifs |
| midnight | Midnight Storybook | Celestial skies, layered cloud forms, luminous serif type |
| artdeco | Gilded Botanical | Emerald and gold, botanical veins and decorative frames |
| scrapbook | Illustrated Journal | Warm paper, leafy inkwork and layered book pages |
| manga | Manga Ink | Cream, black and vermilion, ink strokes and panel framing |
| press | E-Ink Press | White, near-black, clear type, neutral charts and monochrome illustrations |

Decorative graphics are original Canvas vector drawings bundled locally as JavaScript; not hand-painted images or remote assets. Statistical charts retain their measured geometry and animations. The final card remains the only gamified card. The E-Ink theme overrides custom palette colors while selected; the original preference remains stored. Grayscale cover derivatives are cached in memory and quantized to 16 levels before image encoding; anti-aliasing and JPEG encoding can produce intermediate shades. Original covers are retained. E-Ink render targets retain the prior 1072×1448 fixed layout and standard reflowable EPUB option. These are not a guarantee of rendering on specific devices.

## Verification

All twelve existing Node test suites passed. In isolated Chromium (scripts injected into a test document due to blocked navigation), the fictional demo and latest December 2 Bookmory backup both rendered 20 cards in six themes at 540×960 and 1072×1448. Representative animation frames were tested for intro, books, time and finale, including exact settled-frame equality. The latest backup imported 938 book entries and produced 223 completed reads. Color test covers were converted to grayscale; standard and illustrated Kobo EPUB archives passed ZIP integrity and monochrome-image checks. No private test dataset is shipped. No physical Kindle/Kobo, Safari, online cover provider, live deployment, PWA or video encoding tests were run in this release.
