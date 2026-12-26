# Cloudflare Workers of the site

| Folder | Worker | What it does |
|---|---|---|
| `chat/` (code in `/chat/chat-worker.js`) | hamachshir-chat | Retired: tells old open pages to refresh. The chat answers in the browser (site.js) |
| `cms-auth/` | hamachshir-cms-auth | GitHub sign-in for the price admin page `/admin` |
| `admin/` | hamachshir-admin | Opens `/admin` only for the owner (GitHub sign-in) and serves the shop's private costs from a D1 database. Costs never go in this repository |
| `gate/` | hamachshir-gate | The "site under construction" code gate |

The code here was copied from what runs in Cloudflare on 2026-12-12. Secrets stay in Cloudflare only.

## From the phone
GitHub app > this repo > Actions > **Deploy workers** > Run workflow, then pick the Worker and the mode:
- **check**: builds the Worker and uploads nothing.
- **deploy**: uploads it to Cloudflare.

Before the first deploy, add two repository secrets (Settings > Secrets and variables > Actions):
`CLOUDFLARE_API_TOKEN` (a token with "Edit Cloudflare Workers" permission) and `CLOUDFLARE_ACCOUNT_ID`.

## Notes
- `compatibility_date` was not readable from Cloudflare, so it is set to 2024-09-23. Run **check** first; after the first real deploy, test the chat and the admin sign-in.
- The gate refuses to deploy until its route is written in `gate/wrangler.toml`.
- To open the site to everyone: delete the `SITE_CODE` secret of hamachshir-gate in Cloudflare (the gate then lets every visit through).
