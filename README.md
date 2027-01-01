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
