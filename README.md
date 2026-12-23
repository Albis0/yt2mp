<div align="center">

<img src="public/icon.png" alt="yt2mp" width="96" height="96">

# yt2mp, landing page

**The site at [yt2mp.onrender.com](https://yt2mp.onrender.com). It describes the app and links the downloads.**

[![Next.js](https://img.shields.io/badge/Next.js-16-15131a?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![license](https://img.shields.io/badge/license-GPL--3.0-ff4a1c?style=flat-square&labelColor=15131a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/yt2mp/yt2mp-web/ci.yml?style=flat-square&labelColor=15131a&label=CI)](https://github.com/yt2mp/yt2mp-web/actions/workflows/ci.yml)
[![app](https://img.shields.io/github/v/release/yt2mp/yt2mp?style=flat-square&labelColor=15131a&color=ff4a1c&label=app)](https://github.com/yt2mp/yt2mp/releases/latest)

**English** | [Türkçe](README.tr.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

</div>

Part of [yt2mp](https://github.com/yt2mp/yt2mp). The site does no downloading itself.

## What is here

- The one-page site: hero with the split Download button (Windows, Linux, Android; on an
  Android phone it downloads the APK straight away), the three download cards, the features,
  **Code signing policy** and **Privacy** sections.
- Two small API routes for the app's AI search (`/api/ai/search`, `/api/ai/verify`). They pass
  the request to Groq and keep no copy.
- Download links come from `lib/site.ts`: the installer, MSI and APK names are derived from one
  `VERSION`, and every link points at the app repo's `releases/latest/download`.

## Develop

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # production build
```

This is a recent Next.js with breaking changes; read `node_modules/next/dist/docs/` before
changing framework-level code.

## Deploy

Render builds the [`Dockerfile`](Dockerfile) in the repo root (a small bun image that serves the
site on `$PORT`); a push to `main` redeploys. The free plan sleeps after 15 minutes, so
[`keepalive.yml`](.github/workflows/keepalive.yml) pings the home page.

## After a desktop release

In `lib/site.ts` set `VERSION` to the new version and do the same for `version` in
`package.json`, then push. The release also needs the APK and MSI attached, or those two
download links 404.

## License

[GNU General Public License v3.0 or later](LICENSE).
