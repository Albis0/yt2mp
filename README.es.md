<div align="center">

<img src="public/icon.png" alt="yt2mp" width="96" height="96">

# yt2mp, página web

**El sitio [yt2mp.onrender.com](https://yt2mp.onrender.com). Describe la app y enlaza las descargas.**

[![Next.js](https://img.shields.io/badge/Next.js-16-15131a?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![licencia](https://img.shields.io/badge/licencia-GPL--3.0-ff4a1c?style=flat-square&labelColor=15131a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/yt2mp/yt2mp-web/ci.yml?style=flat-square&labelColor=15131a&label=CI)](https://github.com/yt2mp/yt2mp-web/actions/workflows/ci.yml)
[![app](https://img.shields.io/github/v/release/yt2mp/yt2mp?style=flat-square&labelColor=15131a&color=ff4a1c&label=app)](https://github.com/yt2mp/yt2mp/releases/latest)

[English](README.md) | [Türkçe](README.tr.md) | **Español** | [Português](README.pt-BR.md) | [Русский](README.ru.md)

</div>

Parte de [yt2mp](https://github.com/yt2mp/yt2mp). El sitio no descarga nada por sí mismo.

## Qué hay aquí

- El sitio de una página: portada con el botón Descargar que se despliega (Windows, Linux,
  Android; en un móvil Android descarga el APK directamente), las tres tarjetas de descarga, las
  funciones y las secciones de **Política de firma de código** y **Privacidad**.
- Dos pequeñas rutas de API para la búsqueda con IA de la app (`/api/ai/search`,
  `/api/ai/verify`). Pasan la petición a Groq y no guardan copia.
- Los enlaces de descarga salen de `lib/site.ts`: los nombres del instalador, el MSI y el APK
  se derivan de una sola `VERSION`, y todos apuntan a `releases/latest/download` del repositorio
  de la app.

## Desarrollo

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # compilación de producción
```

Es una versión reciente de Next.js con cambios incompatibles; lee `node_modules/next/dist/docs/`
antes de tocar código a nivel de framework.

## Despliegue

Render compila el [`Dockerfile`](Dockerfile) de la raíz (una imagen pequeña de bun que sirve el
sitio en `$PORT`); un push a `main` vuelve a desplegar. El plan gratuito se duerme tras 15
minutos, por eso [`keepalive.yml`](.github/workflows/keepalive.yml) consulta la página de inicio.

## Después de una versión de escritorio

En `lib/site.ts` pon `VERSION` a la versión nueva y haz lo mismo con `version` en
`package.json`; luego haz push. La versión también necesita el APK y el MSI adjuntos, o esos
dos enlaces de descarga dan 404.

## Licencia

[GNU General Public License v3.0 o posterior](LICENSE).
