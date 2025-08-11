# **Aplikasi CRUD Pegawai dengan MERN Stack & Bootstrap**

Ini adalah panduan lengkap untuk membuat aplikasi web sederhana yang dapat mengelola data pegawai, mulai dari backend hingga frontend.

### **Daftar Isi**

1. Persiapan Awal
2. Membangun Backend (Express.js & MongoDB)
3. Membangun Frontend (React & Bootstrap)
4. Menjalankan Aplikasi

### **1. Persiapan Awal**

Sebelum memulai, pastikan semua perangkat lunak berikut sudah terinstal di komputer Anda:

- **Node.js dan npm:** Unduh dan instal dari [situs resmi Node.js](https://nodejs.org/).
- **MongoDB:** Unduh dan instal [MongoDB Community Server](https://www.mongodb.com/try/download/community) dari situs resmi. Pastikan Anda dapat mengaksesnya melalui `mongodb://localhost:27017`.
- **Visual Studio Code (VS Code):** Editor kode yang direkomendasikan karena fitur-fiturnya yang lengkap.

### **2. Membangun Backend (Express.js & MongoDB)**

Bagian ini berfokus pada pembuatan API yang akan mengelola data pegawai di database MongoDB.

**Langkah 2.1: Inisialisasi Proyek Backend**

1. Buat folder utama proyek, lalu navigasikan ke folder tersebut.
    
    ```
    mkdir crud-pegawai-mern
    cd crud-pegawai-mern
    
    ```
    
2. Buat folder `backend` di dalam folder utama.
    
    ```
    mkdir backend
    cd backend
    
    ```
    
3. Inisialisasi proyek Node.js dan instal semua paket yang diperlukan.
    
    ```
    npm init -y
    npm install express mongoose cors dotenv
    
    ```
    

**Langkah 2.2: Buat File Konfigurasi dan Model Data**

1. Buat file `.env` di dalam folder `backend` untuk menyimpan variabel lingkungan seperti URL database dan port.
    
    [File .env](https://www.notion.so/File-env-24c12b91add080a3a5fedcdd606a51f8?pvs=21)
    
2. Buat folder `models` dan file `Pegawai.js` di dalamnya. File ini akan mendefinisikan skema data untuk pegawai.

**Langkah 2.3: Buat Rute API CRUD**

1. Buat folder `routes` di dalam folder `backend`.
2. Di dalam folder `routes`, buat file `pegawai.js`. File ini akan berisi semua rute API untuk operasi CRUD.

**Langkah 2.4: Buat Server Utama**

1. Buat file `server.js` di dalam folder `backend`. Ini adalah file utama yang akan menjalankan server Express.
2. Setelah semua file dibuat, Anda bisa menjalankan server backend dari terminal di folder `backend`.
    
    ```
    node server.js
    
    ```
    

### **3. Membangun Frontend (React & Bootstrap)**

Bagian ini akan membuat antarmuka pengguna (UI) yang dapat berinteraksi dengan API backend.

**Langkah 3.1: Buat Proyek React**

1. Kembali ke folder utama proyek, lalu buat aplikasi React baru.
    
    ```
    cd ..
    npx create-react-app frontend
    cd frontend
    
    ```
    
2. Instal **Bootstrap** dan **Axios** (untuk melakukan permintaan API).
    
    ```
    npm install bootstrap react-bootstrap axios
    
    ```
    

**Langkah 3.2: Impor Bootstrap dan Hapus File**

1. Buka proyek di VS Code dan buka file `src/index.js`.
2. Tambahkan `import 'bootstrap/dist/css/bootstrap.min.css';` di bagian atas file.
3. Hapus file `src/App.css` dan hapus baris `import './App.css';` di `src/App.js`.

**Langkah 3.3: Tambahkan Kode Aplikasi CRUD**

1. Ganti semua kode di file `src/App.js` dengan kode lengkap aplikasi CRUD yang menggunakan komponen React-Bootstrap.

### **4. Menjalankan Aplikasi**

Untuk menjalankan aplikasi secara keseluruhan, Anda membutuhkan dua terminal yang berbeda.

- **Terminal 1 (Backend):** Buka terminal baru, masuk ke folder `backend`, dan jalankan server.
    
    ```
    cd crud-pegawai-mern/backend
    node server.js
    
    ```
    
- **Terminal 2 (Frontend):** Buka terminal lain, masuk ke folder `frontend`, dan jalankan aplikasi React.
    
    ```
    cd crud-pegawai-mern/frontend
    npm start
    
    ```
    

Sekarang, aplikasi akan terbuka di browser secara otomatis. Anda bisa mencoba menambah, melihat, mengedit, dan menghapus data pegawai.

[File models/Pegawai.js](https://www.notion.so/File-models-Pegawai-js-24c12b91add0809fb2c9cb90ba3c70df?pvs=21)

[File routes/pegawai.js](https://www.notion.so/File-routes-pegawai-js-24c12b91add080cca817dd09f280f0b2?pvs=21)

[File server.js](https://www.notion.so/File-server-js-24c12b91add08057898ace9f78a7df57?pvs=21)

[File src/index.js](https://www.notion.so/File-src-index-js-24c12b91add0807ca6e9f0dc349af230?pvs=21)

[File src/App.js](https://www.notion.so/File-src-App-js-24c12b91add080f9b0a4c329b5c43e2e?pvs=21)
