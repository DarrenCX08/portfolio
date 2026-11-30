# Portofolio Darren Christopher

Dibuat dengan Vite + React, dari desain high-fidelity "Climax Edition".

## Menjalankan di komputer

```powershell
npm install
```

```powershell
npm run dev
```

## Mengganti isi

Semua teks dan link ada di `src/data.js` (cari `TODO`).

| Yang diisi | Caranya |
| --- | --- |
| Bio, email, LinkedIn | `PROFILE` di `src/data.js` |
| Foto profil | taruh di `public/photos/`, isi `PROFILE.photo: '/photos/me.jpg'` |
| CV | taruh `public/cv.pdf`, isi `PROFILE.cv: '/cv.pdf'` |
| Project | `PROJECTS` (isi `web` kalau ada website) |
| Favorit + cover | `FAVORITES` (tambah `img` per item) |
| Skill di binder | `SKILL_PAGES` |

## Sebelum menambah file pribadi

Repository ini publik. Isi `public/` dan `src/data.js` bisa dibaca siapa saja, dan **tetap ada di riwayat git** walau nanti dihapus.

- CV: buang nomor HP, alamat rumah, NIK, dan tanggal lahir.
- Foto: hapus metadata EXIF (bisa berisi lokasi GPS). Di Windows: klik kanan file → Properties → Details → *Remove Properties and Personal Information*.
- Email: pakai alamat khusus portofolio, karena bisa dipanen bot spam.
- Aktifkan 2FA di GitHub dan Vercel.

## Security header

Header keamanan diatur di `vercel.json`. Kalau nanti menambah layanan luar (analytics, embed video, font eksternal), domainnya harus ditambahkan ke `Content-Security-Policy`.

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Di vercel.com: **Add New → Project**, pilih repository itu.
3. Preset **Vite** terdeteksi otomatis (build `npm run build`, output `dist`). Klik **Deploy**.

Setelah itu setiap `git push` ke branch `main` otomatis di-deploy ulang.
