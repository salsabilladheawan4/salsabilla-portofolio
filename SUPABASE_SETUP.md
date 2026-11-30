# Panduan Menghubungkan Admin CMS ke Supabase (Gratis)

Halaman Admin (`/admin.html`) sudah siap dipakai dengan **Supabase Auth**, **PostgreSQL**, dan **Storage** untuk mengunggah gambar maupun PDF secara online. Ikuti 4 langkah singkat berikut untuk mengaktifkannya:

---

## Langkah 1 — Buat Project Supabase
1. Buka [supabase.com](https://supabase.com) dan masuk dengan akun GitHub/Google Anda.
2. Klik **New Project**, beri nama (misalnya `salsabilla-portofolio`), buat database password, pilih region terdekat (misal *Singapore*), lalu tunggu hingga project aktif (~1 menit).

## Langkah 2 — Jalankan Script SQL (`supabase/schema.sql`)
1. Di dashboard project Supabase Anda, buka menu **SQL Editor** → **New query**.
2. Buka file [supabase/schema.sql](supabase/schema.sql), salin seluruh isinya, tempel ke SQL Editor, lalu klik **Run**.
3. Script tersebut otomatis membuat:
   - 4 tabel (`portfolio_profile`, `portfolio_projects`, `portfolio_experiences`, `portfolio_gallery`)
   - **Row Level Security (RLS)** agar pengunjung publik hanya bisa membaca, dan hanya akun admin Anda yang bisa menambah/mengedit/menghapus
   - Bucket Storage publik bernama **`portfolio-media`** beserta policy upload khusus admin.

## Langkah 3 — Buat Akun Login Admin
1. Di Supabase Dashboard, buka **Authentication** → **Users** → **Add user** → **Create new user**.
2. Masukkan email **`salsabilladheawanshenz@gmail.com`** *(atau `salsabilla24ti@mahasiswa.pcr.ac.id` — keduanya sudah diizinkan di `schema.sql`)* dan password pilihan Anda.
3. Centang **Auto Confirm User** lalu klik **Create user**.
4. *(Opsional tapi disarankan)*: Buka **Authentication** → **Sign In / Providers**, lalu matikan **Allow new users to sign up** agar tidak ada orang lain yang bisa mendaftar.

## Langkah 4 — Isi `js/supabase-config.js` & Sinkronkan Data Awal
1. Di Supabase Dashboard, buka **Project Settings** (ikon gerigi) → **API**.
2. Salin **Project URL** dan **anon public key**, lalu tempel ke [js/supabase-config.js](js/supabase-config.js):
   ```js
   window.SUPABASE_CONFIG = {
     url: 'https://PROJECT-ID-ANDA.supabase.co',
     anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6...',
     storageBucket: 'portfolio-media',
   };
   ```
3. Commit & push perubahan `js/supabase-config.js` ke GitHub (aman karena anon key hanya punya izin baca publik & tulis khusus user terautentikasi lewat RLS).
4. Buka `/admin.html`, login dengan email & password Anda, lalu klik tombol **Sinkron Data Awal** di kanan atas — seluruh 6 proyek, 6 pengalaman, 6 foto galeri, dan profil Anda otomatis masuk ke database Supabase dan siap dikelola dari mana saja!
