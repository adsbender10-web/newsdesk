# Newsdesk (placeholder name)

News site preview with invented sample content. No database yet.

## Run

```powershell
pnpm install
```

```powershell
pnpm build
```

```powershell
pnpm start --port 3200
```

`pnpm dev` runs it with live reload.

## Check

| Command | What it does |
|---|---|
| `pnpm lint` | ESLint |
| `pnpm typecheck` | Route types and TypeScript |
| `pnpm test` | Unit tests |
| `pnpm test:e2e` | Browser tests at phone and desktop width. Build first. Uses installed Edge. |
| `pnpm placeholders` | Redraw placeholders for images that have no photograph yet |

## Where things are

- `src/config/site.ts`: name, sections.
- `src/content/sample/`: invented stories, authors, home page order.
- `src/lib/content/`: the only way pages read content.
- `PLAN.md`, `PROGRESS.md`, `LEGAL.md`, `PHOTOS.md`.

On this computer `C:` is nearly full. Keep the project on `D:` and set `TEMP` and `TMP` to
a folder on `D:` before installing or building. `.npmrc` (not committed) keeps the pnpm
store on `D:`.
