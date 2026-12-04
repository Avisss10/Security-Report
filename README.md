# SECURITY REPORT

Aplikasi pelaporan keamanan dan kebersihan harian untuk petugas security, dengan panel admin untuk memantau laporan per cabang. Terdiri dari tiga bagian:

- **Admin Panel** (`admin/`): dashboard laporan hari ini, arsip, manajemen cabang, manajemen security, profil, dan kelola admin (Super Admin).
- **Backend API** (`backend/`): REST API Node.js/Express dengan MySQL/MariaDB. Mengelola data, autentikasi JWT, dan upload foto.
- **Security App** (`security/`): aplikasi petugas untuk membuat, mengubah, dan menghapus laporan harian, lengkap dengan foto.

---

## Peran

| Peran | `id_level` | Akses |
|---|---|---|
| Security | 2 | Aplikasi petugas. Membuat dan mengelola laporan milik sendiri di cabangnya. |
| Admin | 1 | Admin Panel. Hanya melihat laporan dari cabangnya. Tidak bisa mengelola admin lain. |
| Super Admin | 3 | Semua fitur admin, melihat semua cabang, dan mengelola admin (tambah, ganti cabang, ganti password, hapus). |

Admin harus punya cabang. Peran admin tidak bisa diturunkan menjadi Security.

---

## Fitur Utama

- **Admin Panel**
  - Dashboard laporan hari ini dengan ringkasan (jumlah laporan, petugas aktif, cabang)
  - Arsip laporan dengan filter tanggal, jenis, dan cabang
  - Manajemen cabang dan manajemen security
  - Profil admin: ubah nama, NIP, dan password sendiri
  - Kelola Admin (Super Admin): tambah admin, ubah cabang admin, ganti password admin, hapus admin
- **Security App**
  - Login petugas
  - Dashboard laporan hari ini dan profil
  - Buat laporan dengan foto
  - Edit dan hapus laporan sendiri
- **Backend**
  - REST API untuk semua fitur di atas
  - Autentikasi JWT. Password di-hash dengan bcrypt
  - Pembatasan data per cabang dan per peran di sisi server
  - Upload dan penyajian foto laporan

---

## Struktur Project

```
Security-Report/
├── admin/      # Admin Panel (React 19 + Vite + Tailwind CSS v4)
├── backend/    # Backend API (Node.js + Express 5 + MySQL)
├── security/   # Security App (React 19 + Vite + Tailwind CSS v3)
└── security_db.sql   # Skema dan data awal database
```

---

## Cara Menjalankan

### 1. Database

1. Buat database `security_db` di MySQL/MariaDB (misalnya lewat phpMyAdmin di XAMPP).
2. Import file `security_db.sql`.
3. Tambahkan level Super Admin, lalu pindahkan satu akun admin ke level tersebut:
   ```sql
   INSERT INTO level_user (id_level, nama_level) VALUES (3, 'super_admin');
   UPDATE user SET id_level = 3 WHERE id_user = 1; -- ganti id_user sesuai akun Super Admin
   ```
4. Sesuaikan koneksi di `backend/config/db.js` (host, user, password) dengan konfigurasi MySQL kamu.

### 2. Backend

1. Masuk ke folder `backend/`
2. Install dependencies:
   ```sh
   npm install
   ```
3. Buat file `backend/.env` dan isi `JWT_SECRET` dengan string acak yang panjang.
4. Jalankan server:
   ```sh
   npm start
   ```
   Server berjalan di `http://localhost:5000`

Untuk menjalankan test:
```sh
node --test test/
```

### 3. Admin Panel

1. Masuk ke folder `admin/`
2. Install dependencies, lalu jalankan:
   ```sh
   npm install
   npm run dev
   ```
   Akses di `http://localhost:5173`

### 4. Security App

1. Masuk ke folder `security/`
2. Install dependencies, lalu jalankan:
   ```sh
   npm install
   npm run dev
   ```
   Akses di `http://localhost:5174`

Jalankan backend lebih dulu sebelum frontend.

---

## Catatan

- Folder `backend/uploads/` harus bisa ditulis, karena dipakai untuk menyimpan foto laporan.
- Password lama yang masih plaintext akan di-hash otomatis saat user pertama kali berhasil login.
- Logo dan ikon tab memakai `public/telkom-logo.png` di masing-masing aplikasi. Pastikan penggunaan logo sesuai pedoman brand yang berlaku.
