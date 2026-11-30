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

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Di vercel.com: **Add New → Project**, pilih repository itu.
3. Preset **Vite** terdeteksi otomatis (build `npm run build`, output `dist`). Klik **Deploy**.

Setelah itu setiap `git push` ke branch `main` otomatis di-deploy ulang.
