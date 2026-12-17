# Demo kit

Resettable live demo of the globalize Workflow on this repo. `main` is the baseline and is never changed by a demo.

- **Actions > Demo start > Run workflow** (name = who it's for): creates `demo/<date>-<name>` off `main`, adds a pricing section and refreshed contact copy with deliberate drift (see `seed/en.json`), opens a PR. globalize runs on the PR.
- **Actions > Demo end > Run workflow**: closes every open `demo/*` PR and deletes every `demo/*` branch.

Never merge a demo PR.
