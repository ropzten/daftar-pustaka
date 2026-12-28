# Arsip Saya — daftar pustaka utama

Indeks pustaka pribadi di https://ropzten.github.io/daftar-pustaka/. Halaman ini hanya menampilkan dua koleksi:

1. **52shuku GL** — katalog 10.225 novel GL, 23 rak.
2. **Fanfic GL** — kelompok fanfic (Caitlyn/Vi, HomuMado, ShizNat, Saki, Keqing × Ganyu, Ei × Yae Miko, dan Pairing GL).

Halaman rak dan katalog lengkap tidak disalin ke situs ini. Koleksi itu tinggal di situs terpisah.

## Footer

Setiap halaman menampilkan footer **Daftar pustaka kita** dengan tautan teks:

- **Daftar pustaka** menandai situs ini dan tidak menjadi tautan
- **Fanfic book**: https://ropzten.github.io/fanfic-book/
- **Baihe book**: https://ropzten.github.io/baihe-book/

## Tautan tujuan

Semua tautan koleksi ada di [`destinations.json`](./destinations.json).

- 52shuku GL: https://ropzten.github.io/baihe-book/
- Fanfic GL: https://ropzten.github.io/fanfic-book/
- Kelompok fanfic: halaman dalam di bawah https://ropzten.github.io/fanfic-book/fanfic/, misalnya https://ropzten.github.io/fanfic-book/fanfic/caivi-beranda/

## Pengembangan

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

Base path situs ini adalah `/daftar-pustaka/`.

## Perayap

Setiap halaman HTML memakai `<meta name="robots" content="noindex, nofollow">`. File `public/robots.txt` berisi:

```
User-agent: *
Disallow: /
```
