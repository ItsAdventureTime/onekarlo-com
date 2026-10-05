# System Architecture Guide

This document describes the public site's frontend, build boundary, and
deployment contract. It deliberately omits client identities, locations,
hostnames, addresses, and private infrastructure details.

## Design principles

1. **Progressive enhancement**: the document remains meaningful HTML; TypeScript
   adds filtering, dialogs, terminal behavior, and topology interaction.
2. **Small runtime surface**: Vite compiles native TypeScript and CSS without a
   frontend framework runtime or client-side router.
3. **Data-driven content**: project, profile, navigation, terminal, and topology
   content live in typed source modules rather than being duplicated in event
   handlers or styles.
4. **Privacy by default**: public copy uses capability and system-pattern
   language. Identifying client, company, location, host, and credential data
   stays out of the public repository.
5. **Reproducible delivery**: builds run from the lockfile inside the project
   Docker Sandbox; Wrangler uploads only the verified static output.

## Execution planes

The project separates control, local execution, and production delivery:

| Plane | Responsibility |
| --- | --- |
| macOS control plane | Source edits, Git, `gh`, SSH, and deployment orchestration |
| Docker Sandbox | Local npm, TypeScript, Vite build, preview, and UI verification |
| Cloudflare production plane | Workers Static Assets serving `https://onekarlo.com` at the edge |

Use `jk-sbx-project exec` for local project commands. Production deployment
uploads the built static directory to Cloudflare Workers Static Assets; the
public endpoint is the custom domain `https://onekarlo.com` (not a Vercel
app). The default Worker address (`https://onekarlo-com.example-account.workers.dev`)
is not accessible to the public (`workers_dev: false`).

## Runtime flow

```text
[ Browser ]
    │ HTTPS (https://onekarlo.com)
    ▼
[ Cloudflare Workers Static Assets ]
    │ static request
    ▼
[ dist/ ]
    ├── index.html
    ├── assets/*.js
    ├── assets/*.css
    └── public fallback files
```

Cloudflare serves the generated static directory at the edge. The site has no
server-side application, runtime database, or API dependency in the browser.

## Frontend modules

```text
index.html
└── src/main.ts
    ├── src/data.ts       profile, navigation, terminal, topology data
    ├── src/projects.ts   active-project data and project UI
    ├── src/terminal.ts   simulated command-line interaction
    ├── src/topology.ts   node inspector and connection state
    ├── src/clipboard.ts  copy interaction and status feedback
    └── src/styles/
        ├── tokens.css       colors, type, spacing, motion tokens
        ├── main.css         layout and global rules
        └── components.css   section and component styles
```

`src/projects.ts` owns the Active Projects & Systems collection. Each entry
contains a stable identifier, a category, a short capability description,
representative systems, a status, and optional detail content. Rendering,
filter state, dialog state, focus return, and empty-state messaging remain in
the same feature boundary.

## Interaction, accessibility, and memory safety

The interface applies modern web standards and WCAG 2.2 AA accessibility:

- category filters expose their pressed state with `aria-pressed`;
- project cards are keyboard-operable and open an accessible, labeled dialog;
- Escape closes the dialog and focus returns to the triggering card;
- focus trap and `inert` background handling isolate active modal interactions;
- non-actionable static cards avoid `tabindex="0"` to eliminate redundant keyboard tab stops;
- interactive targets satisfy the minimum 44px touch target guidelines;
- contrast ratios for body, dimmed, and terminal text meet WCAG AA standards (≥4.5:1);
- visible `:focus-visible` styles remain distinct for keyboard navigation;
- canvas particle loops manage `requestAnimationFrame` with explicit handle tracking,
  teardown on tab inactivity, and reduced-motion bypass to eliminate CPU/memory leaks;
- pointer-follow decoration is nonessential and disabled for reduced-motion users.

## Core Web Vitals & LCP performance

The site implements modern CSS and loading optimizations to minimize Largest Contentful Paint:

- `font-size-adjust: from-font` metric stabilization prevents layout reflows during web font swaps;
- `content-visibility: auto` with `contain-intrinsic-size` defers rendering of offscreen sections (`#projects`, `#topology`, `#philosophy`), minimizing initial layout calculation and main-thread blocking;
- hero section styles are inlined in `<head>` for zero-delay First Contentful Paint.

## Responsive layout and content

The page uses a wide shared canvas with fluid gutters on large screens. Text
blocks keep a local readable measure, while the hero, project collection,
topology inspector, and philosophy steps use CSS Grid to fill the available
space. Section spacing is tokenized so adjacent sections do not create a large
gap by stacking independent spacer values.

Visible copy uses English (US), sentence case, short sentences, and concrete
verbs. Project entries stay anonymized and focus on workflows, constraints,
design choices, and safe technical details. See [the UI and UX guide](docs/UI-UX-GUIDE.md)
and [the public content guide](docs/CONTENT-GUIDE.md) before changing layout or
copy.

## Build boundary

The production command is `vite build`, which creates a static bundle in
`dist/`. Local source validation and deployment builds run inside the Docker
Sandbox with `npm ci` followed by `npm run build`. Wrangler uploads only the
generated `dist/` output to Cloudflare.

The deployment artifact boundary is `dist/`: `.git`, credentials, and
unrelated workspace files are never uploaded. `vite preview` may verify
`dist/` inside the sandbox but is not a production server.

## Legacy Caddy and Quadlet contract

The files under `quadlet/` are sanitized reference fragments. They are not a
complete production installation and must not replace an operator's existing
multi-service unit or Caddyfile.

A rootless deployment convention is:

```ini
[Container]
Image=docker.io/library/caddy@sha256:98eb57d882ccd5213d1688764db10c1ca2c58a1ca3a6717a3411ad798f7a423a
ContainerName=caddy
Volume=/home/user/caddy/conf:/etc/caddy:ro,Z
Volume=/home/user/caddy/data:/data:Z
Volume=/home/user/caddy/config:/config:Z
Volume=/home/user/onekarlo-com:/srv/onekarlo-com:ro,Z
Exec=caddy run --config /etc/caddy/Caddyfile --adapter caddyfile
```

Quadlet `.container` and `.volume` files are translated into systemd units.
Read the [Podman systemd unit documentation](https://docs.podman.io/en/latest/markdown/podman-systemd.unit.5.html)
before installing or modifying them. Review the complete host unit for its
actual networks, mounts, image policy, and service dependencies.

## Caddy site contract

The merge fragment in `quadlet/Caddyfile.snippet` models the site-specific
contract:

```caddyfile
onekarlo.com {
    root * /srv/onekarlo-com
    import common_security
    import onekarlo_portfolio_csp
    import private_noindex

    @html path / /index.html
    header @html >Cache-Control "public, max-age=300, must-revalidate"

    @versioned_assets path /assets/*
    header @versioned_assets >Cache-Control "public, max-age=31536000, immutable"

    file_server {
        hide data config storage database db uploads backups .git .env* *.db *.sqlite *.sqlite3
    }
}
```

The complete Caddyfile remains the source of truth. `deploy.sh` checks the
fragment's formatting, validates the active Caddyfile inside the running
container, synchronizes generated public files, and reloads only after a
successful verification.

## Deployment boundary

`wrangler.jsonc` configures a static-assets-only Worker. It intentionally has
no `main` script or asset binding: matching assets are served directly by
Cloudflare, and unmatched paths return the top-level `404.html`. The Vite
`public/_headers` file preserves the security and cache headers that Caddy
previously supplied.

Deploy with the Docker Sandbox:

```bash
jk-sbx-project exec npm run build
docker compose run --rm build npm run verify:workers
docker compose run --rm build npm run preview:workers
docker compose run --rm build npm run deploy:workers
```

Authenticate with `docker compose run --rm build ./node_modules/.bin/wrangler login --device` because the
sandbox cannot receive Wrangler's default `localhost:8976` OAuth callback.

The Compose build service mounts `.wrangler` as ephemeral tmpfs and stores
Wrangler credentials in the external `onekarlo-com-wrangler-auth` volume. The
former prevents stale temporary bundle paths; the latter survives container
recreation and `docker compose down -v`.

See [the Workers deployment guide](docs/CLOUDFLARE-WORKERS.md) for
authentication and custom-domain cutover steps.

### Legacy VPS deployment

`deploy.sh` targets the configured VPS directly. Run it without environment
variables or command-line arguments:

```bash
./deploy.sh
```

The script expects the existing rootless Caddy service to use:

- `/home/user/caddy/conf/Caddyfile` on the host, mounted at
  `/etc/caddy/Caddyfile` inside the container;
- `/home/user/.config/containers/systemd/caddy/caddy.container`;
- `/home/user/onekarlo-com` on the host, mounted at `/srv/onekarlo-com`.

It builds in the project Docker Sandbox, expands the live Caddyfile's absolute
handler imports, streams it through standard input to Caddy for validation,
syncs the generated site, and reloads Caddy only after validation. Podman is
used only on the VPS to inspect and reload the rootless Caddy container. The
script does not install Quadlets, replace the complete Caddyfile, or create
missing production paths.
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the runbook.

## Change impact guide

| Change | Primary files | Verification |
| --- | --- | --- |
| Project content | `src/projects.ts`, `docs/CONTENT-GUIDE.md` | build, content/privacy review |
| Filter or dialog behavior | `src/projects.ts`, `src/main.ts` | keyboard and mobile QA |
| Layout or motion | `src/styles/` | desktop/mobile/reduced-motion QA |
| Terminal or topology | `src/terminal.ts`, `src/topology.ts` | build and interaction QA |
| Delivery behavior | `deploy.sh`, `docs/DEPLOYMENT.md` | `bash -n`, sandbox build, dry review |
| Caddy reference | `quadlet/`, `ARCHITECTURE.md` | format and syntax review |
