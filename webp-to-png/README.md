# WebP to PNG Converter

Turn WebP pictures into PNGs, up to a hundred at once, with their transparent areas kept. JPG, AVIF, GIF and BMP files work too. Each PNG lies as a slide on a light table, and all of them download as one ZIP.

Live: <https://tools.muhammadhassaanjaved.com/webp-to-png/>

## The world: Light table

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
