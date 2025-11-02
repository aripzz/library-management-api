# 📚 Library Management RESTful API

API ini adalah sistem manajemen perpustakaan yang dibangun menggunakan **NestJS** (Node.js framework) dan **TypeORM** dengan database **PostgreSQL**. API ini mendukung autentikasi JWT, otorisasi berbasis peran (Admin/Member), dan operasi CRUD (Create, Read, Update, Delete) untuk buku, penulis, dan transaksi peminjaman.

-----

## ✨ Fitur Utama

  * **Autentikasi JWT**: Aman menggunakan *token* JSON Web.
  * **Otorisasi Berbasis Peran**: Membedakan hak akses antara `admin` dan `member`.
  * **Modul CRUD**: Pengelolaan pengguna, buku, dan penulis.
  * **Transaksi Peminjaman**: Endpoint untuk meminjam dan mengembalikan buku, termasuk manajemen stok.
  * **Validasi Data**: Menggunakan NestJS *Pipes* dan *Validation DTO* untuk menjaga integritas data.
  * **Integrasi Eksternal**: Terintegrasi dengan **Google Books API** untuk memperkaya data buku berdasarkan ISBN.
  * **Database Management**: Migrasi skema database menggunakan **dbmate** (SQL-based).

-----

## ⚙️ Persyaratan Sistem

Pastikan Anda telah menginstal yang berikut:

  * **Node.js** (v18+)
  * **npm** atau **yarn**
  * **PostgreSQL** Database Server
  * **dbmate** CLI (opsional, untuk menjalankan migrasi)

-----

## 🚀 Instalasi & Setup

### 1\. Klon Repositori

```bash
git clone <URL_REPOSITORI>
cd library-management-api
```

### 2\. Instalasi Dependensi

```bash
npm install
```

### 3\. Konfigurasi Lingkungan (`.env`)

Buat file `.env` di *root* proyek dan tambahkan variabel lingkungan berikut.

```env
# Server
PORT=3000

# Database PostgreSQL
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=lms_user
POSTGRES_PASSWORD=lms_password
POSTGRES_DB=lms_db

# JWT Authentication
JWT_SECRET=SANGAT_RAHASIA_DAN_PANJANG
JWT_EXPIRATION_TIME=3600s # Contoh: 1 jam
```

### 4\. Menjalankan Migrasi Database (Menggunakan DBMate)

API menggunakan **dbmate** untuk menjalankan migrasi.

  * **Ekspor URL Koneksi:**
    ```bash
    export DATABASE_URL="postgres://lms_user:lms_password@localhost:5432/lms_db?sslmode=disable"
    ```
  * **Jalankan Migrasi:**
    ```bash
    dbmate up
    ```

### 5\. Menjalankan Aplikasi

```bash
# Mode Development (dengan hot-reload)
npm run start:dev
```

-----

## 💡 Endpoint API (Prefix Global: `/api/v1`)

Semua *endpoint* diawali dengan `/api/v1`.

### A. Autentikasi (`/api/v1/auth`)

| Method | Path | Deskripsi | Roles |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Mendaftarkan pengguna baru (default: `member`). | Public |
| `POST` | `/login` | Mendapatkan JWT (Admin/Member). | Public |
| `GET` | `/profile` | Mendapatkan detail profil pengguna terautentikasi. | Auth |

### B. Manajemen Buku & Penulis

| Method | Path | Deskripsi | Roles |
| :--- | :--- | :--- | :--- |
| `POST` | `/authors` | Membuat penulis baru. | Admin |
| `GET` | `/authors` | Melihat semua penulis. | Auth |
| `POST` | `/books` | Membuat buku baru (mencoba *fetch* data Google Books). | Admin |
| `GET` | `/books` | Melihat daftar buku dengan *pagination*. | Auth |
| `GET` | `/books/search-external?isbn=` | Mencari detail buku dari Google Books API. | Admin |

### C. Transaksi Peminjaman (`/api/v1/borrowings`)

| Method | Path | Deskripsi | Roles |
| :--- | :--- | :--- | :--- |
| `POST` | `/borrow` | Mencatat peminjaman buku (mengurangi stok). | Member |
| `PUT` | `/return/:id` | Mencatat pengembalian buku (menambah stok). | Admin/Member |

-----