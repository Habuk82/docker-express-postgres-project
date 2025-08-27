# Docker + Express + PostgreSQL (bonus: Vercel)

Proyek ini dirancang untuk memenuhi task:
1) Memahami konsep **container** dan perbedaannya dengan **virtual machine (VM)**  
2) Membuat & menjalankan **Dockerfile** untuk aplikasi sederhana (Node.js/Express)  
3) Menggunakan **Docker CLI** untuk build image, run, stop, dan remove container  
4) Mengatur **multi-container** menggunakan `docker-compose.yml` (Express API + PostgreSQL)  
5) Menjelaskan manfaat Docker dalam workflow **development, testing, deployment**  
6) **Bonus**: Folder `vercel/` berisi varian **serverless** untuk dideploy ke Vercel.  
7) **Opsional**: Folder `previous_project/` berisi proyek Express Anda sebelumnya (hasil ekstrak zip yang Anda kirim).

---

## 0. Prasyarat
- **Docker** & **Docker Compose** terpasang
- **Node.js 18+** hanya jika ingin menjalankan tanpa Docker
- Optional: akun database cloud (mis. **Neon**, Supabase) untuk deploy ke Vercel

---

## 1. Konsep: Container vs Virtual Machine
- **VM** meniru satu OS lengkap (guest OS) di atas hypervisor. Overhead besar: boot OS, alokasi RAM/CPU lebih berat.
- **Container** berbagi kernel host; hanya paketkan aplikasi + dependensi. Lebih ringan, start/stop cepat, density tinggi.
- **Analogi**: VM = satu rumah lengkap; Container = unit apartemen dalam gedung yang sama (kernel).

**Implikasi praktis**  
- Build sekali, jalan di mana saja (selama ada runtime container).  
- Isolasi proses & dependensi → mengurangi “works on my machine”.  
- Scaling lebih efisien.

---

## 2. Struktur Proyek

```
.
├─ docker-compose.yml            # Orkestrasi API + PostgreSQL
├─ .env.example                  # Contoh variabel env
├─ postgres/
│  └─ init.sql                   # Schema + seed awal
├─ server/                       # Aplikasi Express untuk Docker
│  ├─ Dockerfile
│  ├─ .dockerignore
│  ├─ package.json
│  └─ src/
│     ├─ index.js
│     └─ db.js
├─ vercel/                       # Varian serverless untuk Vercel
│  ├─ vercel.json
│  ├─ package.json
│  └─ api/
│     └─ index.js
└─ previous_project/             # Proyek Express lama Anda (opsional)
```

---

## 3. Menjalankan dengan Docker Compose (DEV lokal)

1. Salin `.env.example` → `.env` bila perlu menyesuaikan port/user/pass.
2. Jalankan:
   ```bash
   docker compose up --build
   ```
3. Akses:
   - API: `http://localhost:3000/health`
   - Todos: `GET http://localhost:3000/todos`

**Command CLI yang berguna**  
- Build image manual: `docker build -t my-api ./server`  
- Jalankan container manual: `docker run -p 3000:3000 --env-file .env my-api`  
- Lihat container berjalan: `docker ps`  
- Hentikan: `docker stop <container_id>`  
- Hapus: `docker rm <container_id>` atau `docker rm -f <container_id>`  
- Hapus image: `docker rmi <image_id>`

**Data Postgres** disimpan di volume `dbdata` (persistent).

---

## 4. Endpoint API
- `GET /health` — cek koneksi database.
- `GET /todos` — daftar todo.
- `POST /todos` — body `{ "title": "..." }` → buat todo.
- `PUT /todos/:id` — body `{ "title": "...", "done": true|false }`
- `DELETE /todos/:id`

---

## 5. Menjalankan Tanpa Docker (opsional)
```bash
cd server
npm install
cp ../.env.example ../.env    # atau set env Anda sendiri
npm run start
# pastikan POSTGRES_HOST=localhost dan PostgreSQL lokal aktif
```

---

## 6. Deploy ke **Vercel** (Serverless)

Vercel tidak menjalankan docker-compose. Untuk produksi, gunakan varian **serverless** di folder `vercel/` dan hubungkan ke **Postgres cloud** (contoh: **Neon**).

Langkah singkat:
1. Buat database Neon → salin `DATABASE_URL` (biasanya butuh SSL).  
2. Masuk ke **Vercel Dashboard** → import project dari folder `vercel/`.  
3. Set **Environment Variable**: `DATABASE_URL=<string dari Neon>`  
4. Deploy. Endpoint akan tersedia di:
   - `GET https://<your-app>.vercel.app/api/health`
   - `GET/POST/PUT/DELETE https://<your-app>.vercel.app/api/todos[...]`

> **Catatan**: Jalankan schema sekali (membuat tabel `todos`). Anda dapat menjalankan query berikut dari client SQL di Neon:
> ```sql
> CREATE TABLE IF NOT EXISTS todos (
>   id SERIAL PRIMARY KEY,
>   title TEXT NOT NULL,
>   done BOOLEAN NOT NULL DEFAULT false,
>   created_at TIMESTAMP NOT NULL DEFAULT NOW()
> );
> ```

---

## 7. Manfaat Docker untuk Dev/Test/Deploy
- **Dev**: Lingkungan konsisten (Node, PostgreSQL) untuk semua anggota tim.
- **Test**: Layanan dependensi (DB, cache) dinyalakan ephemeral via Compose untuk integration test.
- **Deploy**: Image immutable → rollbacks mudah, scaling via orkestrator (k8s, ECS, etc.).

---

## 8. Menggabungkan dengan Proyek Lama
Folder `previous_project/` berisi hasil ekstrak zip Anda. Anda bisa:
- Menyalin route/controller dari proyek lama ke `server/src/`.
- Atau, deploy ke Vercel menggunakan folder `vercel/` dan memetakan kembali endpoint/logic lama.

---

## 9. Troubleshooting
- **Port sudah dipakai**: ubah `PORT` di `.env` atau matikan proses yang memakai 3000.
- **DB connection error**: pastikan service `db` berjalan (`docker compose ps`) dan host di `.env` adalah `db` ketika di dalam Compose.
- **Vercel error**: cek `DATABASE_URL` dan pastikan SSL aktif pada penyedia DB (Neon/Supabase).
