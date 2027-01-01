# Moodle LMS + Database (`moodle&database`)

Setup Moodle (`https://github.com/moodle/moodle` — Moodle 6.0dev) beserta **Database MariaDB**, **Backend PHP/Apache**, **Admin CLI & Account**, dan **Moodle Core**.

## Penandaan Komponen

| Komponen | Lokasi / Service | Keterangan |
| :--- | :--- | :--- |
| **[DATABASE]** | `docker-compose.yml` (`moodle_db`), `config.template.php`, `scripts/seed_dummy_data.php` | MariaDB 11.4 (`utf8mb4_unicode_ci`), konfigurasi koneksi DB, dan seeder dataset dummy |
| **[BACKEND]** | `Dockerfile`, `entrypoint.sh`, `lib/`, `public/webservice/` | Runtime PHP 8.3 + Apache, ekstensi Moodle, Composer, dan CLI installer |
| **[ADMIN]** | `admin/`, `entrypoint.sh` (`MOODLE_ADMIN_*`) | Modul administrasi Moodle, CLI installer (`admin/cli/install_database.php`), dan akun `admin` (`Admin123!`) |
| **[MOODLE]** | `docker-compose.yml` (`moodle`), `public/`, `index.php`, `composer.json` | Core LMS Moodle (`github.com/moodle/moodle`) sebagai web & learning engine |

## Struktur Folder

- `moodle/` — Source code resmi dari `https://github.com/moodle/moodle`
- `Dockerfile` — Image PHP 8.3 + Apache (DocumentRoot `/var/www/html/public`) + ekstensi PHP Moodle + Composer
- `docker-compose.yml` — Orkestrasi container `db` (MariaDB), `moodle` (Web/UI), dan `phpmyadmin`
- `docker/config.template.php` — Template `config.php` Moodle yang terhubung ke MariaDB
- `docker/entrypoint.sh` — Otomatis install Composer dependencies, schema database Moodle (`mdl_*`), dan seeding dataset dummy saat pertama kali dijalankan
- `scripts/seed_dummy_data.php` — Script CLI PHP idempoten untuk mengisi dataset dummy via API resmi Moodle

## Cara Menjalankan

> **Prasyarat:** Pastikan **Docker Desktop** sudah terpasang dan berjalan di Windows.

1. Buka terminal (PowerShell / CMD) di folder `Moddle`:
   ```powershell
   cd "c:\Users\rakha\Downloads\Tugas Pak Al\Moddle"
   docker compose up -d --build
   ```
2. Tunggu proses build & inisialisasi pertama selesai (bisa pantau log dengan):
   ```powershell
   docker compose logs -f moodle
   ```
   Proses pertama kali akan otomatis:
   - Menjalankan `composer install --no-dev`
   - Membuat `moodle/config.php`
   - Menginstall seluruh tabel Moodle (`mdl_*`) ke MariaDB
   - Mengisi dataset dummy melalui `scripts/seed_dummy_data.php`
3. Akses layanan di browser:
   - **Moodle LMS (Frontend/UI):** http://localhost:8080
   - **phpMyAdmin (Database Viewer):** http://localhost:8081 (User: `moodleuser`, Password: `moodlepass`, Database: `moodle`)

## Akun Dummy yang Tersedia

| Role | Username | Password | Keterangan |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `Admin123!` | Administrator situs |
| **Dosen** | `dosen_al`, `dosen_sari`, `dosen_budi` | `Dosen123!` | Pengampu 4 mata kuliah |
| **Mahasiswa** | `mhs_rakha`, `mhs_nadia`, `mhs_dimas`, `mhs_alya`, `mhs_fajar`, `mhs_citra`, `mhs_rizky`, `mhs_dewi`, `mhs_ilham`, `mhs_tari` | `Mhs123!` | Terdaftar di semua mata kuliah |

## Isi Dataset Dummy

- **2 Kategori:** Teknik Informatika (`TI-2026`), Sistem Informasi (`SI-2026`)
- **4 Mata Kuliah:**
  - `BASDAT101` — Basis Data & Pemodelan Relasional
  - `WEB201` — Pemrograman Web & Integrasi LMS
  - `ALG102` — Struktur Data & Algoritma
  - `ERP301` — Sistem Informasi Enterprise
- **Modul per Mata Kuliah:** Forum Diskusi, Tugas 1 (`assign`), dan Kuis Evaluasi (`quiz`)
- **Nilai (Grades):** Nilai Tugas & Kuis beserta feedback otomatis untuk seluruh 10 mahasiswa di setiap mata kuliah.

## Perintah Tambahan

- **Menjalankan ulang seeder secara manual:**
  ```powershell
  docker compose exec moodle php /opt/moodle-scripts/seed_dummy_data.php
  ```
- **Reset total database & mulai ulang dari awal:**
  ```powershell
  docker compose down -v
  docker compose up -d
  ```
