# Love Shot

## Jalankan
1. Pasang Node.js versi 20 ke atas.
2. `npm install`
3. `npm run dev`, lalu buka http://localhost:3000

## Personalisasi
- Tulisan: `lib/isi.ts`
- Lagu: taruh file MP3 milikmu di `public/lagu.mp3`. Tanpa file itu, yang terdengar melodi kotak musik.

## Database (sudah disiapkan)
Tabel `balasan` sudah ada di Neon dan `.env.local` sudah terisi. Jangan bagikan file itu.
Baca balasan di SQL Editor Neon: `SELECT * FROM balasan ORDER BY dibuat DESC;`

## Online
Unggah ke GitHub, impor di https://vercel.com, tambahkan `DATABASE_URL` di Environment Variables, lalu Deploy.

## Foto
Upload ke `public/foto/`. Nama file jadi keterangan foto, angka di depan mengatur urutan.
