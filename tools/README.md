# Readable pages

`build-pages.js` writes the pages that search engines and AI assistants can read without running scripts:
`phone-*.html`, `cat-*.html`, `guide-*.html`, `guides.html`, `llms.txt` and `sitemap.xml`.

- Never edit those files by hand: the workflow **Build readable pages** rewrites them after every change of prices, products or page templates.
- The guides' text is in `guides.js`. Prices and models come from the site's own data.
- To build locally: `cd tools && npm ci && npm run build`.
- `product.html` and `category.html` are the templates. If an element id there is renamed, the build stops with an error.
