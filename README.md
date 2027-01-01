# Yayasan Awal Amanah Kita

Landing page: React, Vite, Tailwind CSS v4, shadcn/ui, Motion.

```bash
npm install
npm run dev      # http://localhost:5173/Yayasan-Awal-Amanah-Kita/
npm run deploy   # build, lalu terbitkan ke GitHub Pages (branch gh-pages)
```

Yang biasanya perlu diubah:

- `src/data/projects.json`: proyek, dana, status, koordinat. Semua angka total di halaman dihitung dari sini.
- `src/data/copy.ts`: teks Indonesia, Inggris, dan Arab.
- `src/data/site.ts`: telepon, alamat, email. Nilai kosong tidak ditampilkan.

## Design system

Dokumentasi: https://farishiddiq.github.io/Yayasan-Awal-Amanah-Kita/design-system/

- `src/components/kit/`: sepuluh komponen filantropi. Landing page dan dokumentasi memakai file yang sama.
- `src/index.css`: token warna, sudut, dan huruf.
- `src/docs/`: halaman dokumentasi.
- `scripts/registry.mjs`: membuat registry shadcn di `public/r` setiap build.

```bash
npx shadcn@latest add https://farishiddiq.github.io/Yayasan-Awal-Amanah-Kita/r/pledge-panel.json
```
