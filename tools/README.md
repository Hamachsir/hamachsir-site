# Readable pages

`build-pages.js` writes the pages that search engines and AI assistants can read without running scripts:
`phone-*.html`, `cat-*.html`, `guide-*.html`, `guides.html`, `llms.txt` and `sitemap.xml`.

- Never edit those files by hand: the workflow **Build readable pages** rewrites them after every change of prices, products or page templates.
- The guides' text is in `guides.js`. Prices and models come from the site's own data.
- To build locally: `cd tools && npm ci && npm run build`.
- `product.html` and `category.html` are the templates. If an element id there is renamed, the build stops with an error.

## Tests

`tests/` checks the customer flows (search, product, cart, order message, keyboard) and the chat and gate Workers.
Run: `cd tests && npm ci && npm test` (set `CHROME` to a Chrome or Chromium program if it isn't installed in the usual place).
GitHub runs them on every change ("Tests" in Actions). No order or message is ever sent.

`chat/catalog.json` is built here too. The chat reads products and prices from it.
