# Personal Branding & Portfolio (React + Vite)

Website portfolio frontend-only dengan mode edit bawaan. Tidak ada backend, database, atau login.

## Menjalankan

```bash
npm install
npm run dev        # buka http://localhost:5173
npm run build      # hasil build ada di folder dist/
npm run preview    # coba hasil build secara lokal
```

Butuh Node.js 18 atau lebih baru.

## Cara mengisi konten

1. Klik tombol **Edit Portfolio** (kanan bawah). Tombol tambah / edit / hapus muncul di tiap section.
2. Klik **Manage Content** untuk mengubah nama, headline, foto profil, CV (PDF), teks About, dan kontak.
3. Skill, project, pengalaman, sertifikat, dan galeri diedit langsung di section masing-masing.
4. Tab **Data** berisi Export JSON, Import JSON, dan Reset ke data awal (dengan konfirmasi).

## Penyimpanan data (penting)

- Teks disimpan di `localStorage`, gambar dan CV di `IndexedDB`, keduanya di browser Anda.
- Data **tidak** tersinkron ke browser atau perangkat lain, dan hilang jika data browser dibersihkan.
- Gunakan **Export JSON** secara berkala sebagai backup.
- Agar semua pengunjung melihat konten yang sama, ubah data default di `src/data/initialData.js` lalu deploy ulang.
  Foto tidak ikut default; hanya tersimpan di browser tempat Anda mengunggahnya.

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
