# WebP to JPG Converter

Turn WebP pictures into JPGs, up to a hundred at once, at a quality of 75, 90 or 100 percent. Transparent parts are filled with white, black or a color. PNG, AVIF, GIF, BMP and SVG files work too, and a file that is a JPG already is passed on unchanged. All of them download as one ZIP.

Live: <https://tools.muhammadhassaanjaved.com/webp-to-jpg/>

## The world: Trimming mat

A JPG lets nothing shine through, so each picture is a paper print on a photo lab's trimming mat.

This tool is a **world page**: the page is a physical object from the tool's own world, with its own CSS, fonts and mode. It does not load `crusher-ui-kit` and has no theme switcher.

## Shared converter

`svg-to-png`, `webp-to-png`, `webp-to-jpg` and `jfif-to-jpg` are one converter on four pages. The styles and the script between the `CONVERTER-*-START/END` comments are the same on all of them. Edit them in `svg-to-png/index.html`, then run `npm run build`, which copies them to the others. `npm run check:static` fails when they differ.

## Privacy

This tool runs entirely in your browser. There is no server. No data is uploaded, no telemetry, no analytics. The only network requests fired are the page-load fetches for Google Fonts; your inputs and outputs never leave the tab. The "Suggest an improvement" form posts to Web3Forms only when you submit it.

## Contract

Validated by `tools-hub/scripts/check-static.mjs` (world-page contract: SEO block, CSP, feedback form, hub link, prose + FAQ, no kit pins). Run `npm run check:static` from the repo root before committing.

## Development

Open `index.html` directly in a browser. No build, no dependencies. Verify at 1440 and 390 via Playwright `setViewportSize` before shipping.

## License

MIT.
