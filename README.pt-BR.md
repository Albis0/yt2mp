<div align="center">

<img src="public/icon.png" alt="yt2mp" width="96" height="96">

# yt2mp, página web

**O site [yt2mp.onrender.com](https://yt2mp.onrender.com). Descreve o app e aponta os downloads.**

[![Next.js](https://img.shields.io/badge/Next.js-16-15131a?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![licença](https://img.shields.io/badge/licença-GPL--3.0-ff4a1c?style=flat-square&labelColor=15131a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/yt2mp/yt2mp-web/ci.yml?style=flat-square&labelColor=15131a&label=CI)](https://github.com/yt2mp/yt2mp-web/actions/workflows/ci.yml)
[![app](https://img.shields.io/github/v/release/yt2mp/yt2mp?style=flat-square&labelColor=15131a&color=ff4a1c&label=app)](https://github.com/yt2mp/yt2mp/releases/latest)

[English](README.md) | [Türkçe](README.tr.md) | [Español](README.es.md) | **Português** | [Русский](README.ru.md)

</div>

Parte do [yt2mp](https://github.com/yt2mp/yt2mp). O site não baixa nada por si mesmo.

## O que há aqui

- O site de uma página: topo com o botão Baixar que se abre (Windows, Linux, Android; em um
  celular Android baixa o APK direto), os três cartões de download, os recursos e as seções de
  **Política de assinatura de código** e **Privacidade**.
- Duas pequenas rotas de API para a busca com IA do app (`/api/ai/search`, `/api/ai/verify`).
  Repassam o pedido ao Groq e não guardam cópia.
- Os links de download vêm de `lib/site.ts`: os nomes do instalador, do MSI e do APK derivam de
  uma única `VERSION`, e todos apontam para `releases/latest/download` do repositório do app.

## Desenvolvimento

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # build de produção
```

É uma versão recente do Next.js com mudanças incompatíveis; leia `node_modules/next/dist/docs/`
antes de mexer em código de nível de framework.

## Deploy

O Render compila o [`Dockerfile`](Dockerfile) da raiz (uma imagem pequena de bun que serve o
site em `$PORT`); um push na `main` faz novo deploy. O plano gratuito dorme após 15 minutos, por
isso o [`keepalive.yml`](.github/workflows/keepalive.yml) consulta a página inicial.

## Depois de uma versão do desktop

Em `lib/site.ts` coloque `VERSION` na versão nova e faça o mesmo com `version` em
`package.json`; depois dê push. A versão também precisa ter o APK e o MSI anexados, senão esses
dois links de download dão 404.

## Licença

[GNU General Public License v3.0 ou posterior](LICENSE).
