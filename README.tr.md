<div align="center">

<img src="public/icon.png" alt="yt2mp" width="96" height="96">

# yt2mp, tanıtım sayfası

**[yt2mp.onrender.com](https://yt2mp.onrender.com) sitesi. Uygulamayı anlatır ve indirme bağlantılarını verir.**

[![Next.js](https://img.shields.io/badge/Next.js-16-15131a?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![lisans](https://img.shields.io/badge/lisans-GPL--3.0-ff4a1c?style=flat-square&labelColor=15131a)](LICENSE)
[![CI](https://img.shields.io/github/actions/workflow/status/yt2mp/yt2mp-web/ci.yml?style=flat-square&labelColor=15131a&label=CI)](https://github.com/yt2mp/yt2mp-web/actions/workflows/ci.yml)
[![uygulama](https://img.shields.io/github/v/release/yt2mp/yt2mp?style=flat-square&labelColor=15131a&color=ff4a1c&label=uygulama)](https://github.com/yt2mp/yt2mp/releases/latest)

[English](README.md) | **Türkçe** | [Español](README.es.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

</div>

[yt2mp](https://github.com/yt2mp/yt2mp) projesinin parçası. Site kendisi hiçbir şey indirmez.

## İçinde ne var

- Tek sayfalık site: bölünen İndir düğmeli ana bölüm (Windows, Linux, Android; Android telefonda
  doğrudan APK iner), üç indirme kartı, özellikler, **Kod imzalama politikası** ve **Gizlilik**
  bölümleri.
- Uygulamanın AI araması için iki küçük API yolu (`/api/ai/search`, `/api/ai/verify`). İsteği
  Groq'a iletirler, kopya tutmazlar.
- İndirme bağlantıları `lib/site.ts` içinden gelir: yükleyici, MSI ve APK adları tek bir
  `VERSION`'dan türer ve hepsi uygulama deposunun `releases/latest/download` adresine bakar.

## Geliştirme

```bash
bun install
bun run dev      # http://localhost:3000
bun run build    # üretim derlemesi
```

Bu, kırıcı değişiklikleri olan yeni bir Next.js; framework seviyesinde bir şeyi değiştirmeden
önce `node_modules/next/dist/docs/` klasörünü oku.

## Yayın

Render, depo kökündeki [`Dockerfile`](Dockerfile)'ı derler (siteyi `$PORT`'ta sunan küçük bir bun
imajı); `main`'e push yeniden yayınlar. Ücretsiz plan 15 dakikada uyur, bu yüzden
[`keepalive.yml`](.github/workflows/keepalive.yml) ana sayfayı yoklar.

## Masaüstü sürümünden sonra

`lib/site.ts` içinde `VERSION`'ı ve `package.json` içinde `version`'ı yeni sürüme çek, push et.
Sürümde APK ve MSI de ekli olmalı, yoksa o iki indirme bağlantısı 404 verir.

## Lisans

[GNU Genel Kamu Lisansı v3.0 veya üstü](LICENSE).
