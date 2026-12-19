# Personal Branding & Portfolio (React + Vite)

Website portfolio frontend-only dalam mode baca-saja. Tidak ada backend, database, atau login.

## Menjalankan

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build ada di folder dist/
npm run preview    # coba hasil build secara lokal
```

Butuh Node.js 18 atau lebih baru.

## Penyimpanan data (penting)

- Konten publik berasal dari `public/portfolio-backup.json` dan `src/data/initialData.js`.
- Untuk memperbarui konten, ubah file sumber tersebut dan deploy ulang.
- Perubahan di browser pengunjung tidak mengubah konten yang dilihat pengunjung lain.

## Struktur

```
src/
  components/   komponen UI bersama (Modal, ImagePicker, Lightbox, Navbar, ...) + manage/ (panel edit)
  sections/     Hero, About, Skills, Projects, Experience, Certifications, Gallery, Contact
  pages/        Home (menyusun semua section)
  context/      StoreContext (state, CRUD, toast)
  hooks/        useImageUrl, useTheme, useActiveSection
  storage/      idb.js (IndexedDB), localData.js (localStorage)
  utils/        image, links, format, backup (export/import)
  data/         initialData.js (data awal / placeholder)
```

## Deploy

`npm run build` lalu unggah isi folder `dist/` ke Netlify, Vercel, Cloudflare Pages, atau GitHub Pages
(`base` sudah `./`, jadi aman di subfolder).
