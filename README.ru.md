<div align="center">

<img src="public/icon.png" alt="yt2mp" width="96" height="96">

# yt2mp, сайт

**Сайт [yt2mp.onrender.com](https://yt2mp.onrender.com). Описывает приложение и даёт ссылки на загрузку.**

[![Next.js](https://img.shields.io/badge/Next.js-16-15131a?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![лицензия](https://img.shields.io/badge/лицензия-GPL--3.0-ff4a1c?style=flat-square&labelColor=15131a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/yt2mp/yt2mp-web/ci.yml?style=flat-square&labelColor=15131a&label=CI)](https://github.com/yt2mp/yt2mp-web/actions/workflows/ci.yml)
[![приложение](https://img.shields.io/github/v/release/yt2mp/yt2mp?style=flat-square&labelColor=15131a&color=ff4a1c&label=приложение)](https://github.com/yt2mp/yt2mp/releases/latest)

[English](README.md) | [Türkçe](README.tr.md) | [Español](README.es.md) | [Português](README.pt-BR.md) | **Русский**

</div>

Часть проекта [yt2mp](https://github.com/yt2mp/yt2mp). Сам сайт ничего не скачивает.

## Что здесь

- Одностраничный сайт: главный блок с раскрывающейся кнопкой «Скачать» (Windows, Linux,
  Android; на телефоне с Android сразу скачивается APK), три карточки загрузки, возможности и
  разделы **Политика подписи кода** и **Конфиденциальность**.
- Два небольших API-маршрута для ИИ-поиска приложения (`/api/ai/search`, `/api/ai/verify`).
  Они передают запрос в Groq и не хранят копий.
- Ссылки на загрузку берутся из `lib/site.ts`: имена установщика, MSI и APK выводятся из одной
  `VERSION`, и все ведут на `releases/latest/download` репозитория приложения.

## Разработка

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # производственная сборка
```

Это свежая версия Next.js с несовместимыми изменениями; прочтите `node_modules/next/dist/docs/`
перед правкой кода уровня фреймворка.

## Деплой

Render собирает [`Dockerfile`](Dockerfile) в корне (небольшой образ bun, отдающий сайт на
`$PORT`); push в `main` запускает повторный деплой. Бесплатный тариф засыпает через 15 минут,
поэтому [`keepalive.yml`](.github/workflows/keepalive.yml) опрашивает главную страницу.

## После релиза приложения

В `lib/site.ts` укажите новую `VERSION` и то же самое сделайте для `version` в `package.json`,
затем сделайте push. К релизу должны быть приложены APK и MSI, иначе эти две ссылки дадут 404.

## Лицензия

[GNU General Public License v3.0 или новее](LICENSE).
