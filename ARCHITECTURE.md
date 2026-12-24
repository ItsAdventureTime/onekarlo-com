# System Architecture Guide

This document describes the public site's frontend, build boundary, and
deployment contract. It deliberately omits client identities, locations,
hostnames, addresses, and private infrastructure details.

## Design principles

1. **Progressive enhancement**: the document remains meaningful HTML; TypeScript
   adds the guided opening, the scroll reveals, the lot trace, and the
   theme switch.
2. **Small runtime surface**: Vite compiles native TypeScript and CSS without a
   frontend framework runtime or client-side router.
3. **Content in HTML**: all copy lives in `index.html`, so it can be read, searched,
   and indexed without JavaScript. Scripts only change state.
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
index.html                all content and section anchors
├── public/theme.js       shows script controls and applies a saved theme before paint
└── src/main.ts
    ├── src/story.ts      guided opening: job steps and AI decision
    ├── src/reveal.ts     sections and pictures that appear once on scroll
    ├── src/small.ts      lot trace, payment rule, small pictures, hidden email, navigation highlight
    ├── src/theme.ts      light and dark mode switch
    └── src/styles/
        ├── fonts.css       self-hosted font faces
        ├── tokens.css      light and dark color tokens
        ├── main.css        base, header, progress strip, layout, guided opening
        └── components.css  job record, buttons, pictures, reveals
```

`public/theme.js` is a separate file because the content security policy blocks
inline scripts.

## Interaction, accessibility, and memory safety

The interface applies modern web standards and WCAG 2.2 AA accessibility:

- the lot and payment rule buttons expose their pressed state with `aria-pressed`;
- the job steps are plain text in reading order, and a live region announces changes to
  the cost line;
- short project entries use native `details` elements;
- decorative lines and window controls are hidden from assistive technology;
- `:focus-visible` styles stay distinct in both themes;
- with `prefers-reduced-motion: reduce`, nothing is hidden for a reveal and states change
  without animation.

## Loading

- The first screen is static HTML and CSS and does not wait for a script.
- Fonts are subset WOFF2 files served from the same origin.
- The page has no runtime dependencies, canvas, or third-party requests.

## Responsive layout and content

The page uses a wide shared canvas with fluid gutters on large screens. Text
blocks keep a local readable measure. Sections use CSS Grid and collapse to one column
on phones, where the job record stays pinned at the top while the steps pass below it.
Screens too small to pin it show the record filled in, in one place.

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
| Project content | `index.html`, `docs/CONTENT-GUIDE.md` | build, content/privacy review |
| Guided opening or lot trace | `src/story.ts`, `src/small.ts` | keyboard and mobile QA |
| Layout or motion | `src/styles/` | desktop/mobile/reduced-motion QA |
| Theme or reveals | `src/theme.ts`, `public/theme.js`, `src/reveal.ts` | light, dark, and reduced-motion QA |
| Delivery behavior | `deploy.sh`, `docs/DEPLOYMENT.md` | `bash -n`, sandbox build, dry review |
| Caddy reference | `quadlet/`, `ARCHITECTURE.md` | format and syntax review |
