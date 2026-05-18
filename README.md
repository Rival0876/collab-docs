# 📝 Collab Docs (Real-Time Collaborative Editor)

Project ini adalah aplikasi Real-Time Collaborative Document Editor mirip Google Docs. Dibangun menggunakan **Laravel** untuk backend & UI, serta **Hocuspocus (Node.js)** + **Yjs** untuk sinkronisasi real-time.

## 🛠️ Tech Stack

- **Backend:** Laravel 11 (PHP 8.2)
- **Database:** MySQL
- **Realtime Server:** Hocuspocus (Node.js)
- **Sync Engine:** Yjs (CRDT) & ProseMirror
- **Frontend:** Blade Templates, Vite, TailwindCSS

##  Cara Install & Jalankan

Project ini terdiri dari **2 Server** yang harus dijalankan bersamaan.

### 1. Setup Database (MySQL)
Buat database baru di MySQL/phpMyAdmin bernama `document_db` (sesuai file `.env`).
Lalu jalankan migration di Laravel:
```bash
php artisan migrate

2. Jalankan Server Laravel (Terminal 1)
Di folder utama project (collab-docs):
bash
# Install dependencies PHP
composer install

# Install dependencies JS (Vite)
npm install

# Jalankan Vite (untuk compile CSS/JS)
npm run dev

# Jalankan Server Laravel (di tab terminal baru)
php artisan serve

3. Jalankan Server Hocuspocus (Terminal 2)
Masuk ke folder khusus server Node.js:
bash
cd hocuspocus-server

# Install dependencies Node.js
npm install

# Jalankan WebSocket Server
npm run dev