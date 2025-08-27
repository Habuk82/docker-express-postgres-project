# Express API (Deploy ke Vercel)

## 🚀 Menjalankan secara lokal
```bash
npm install
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## 🔗 Endpoint API
- `GET /api/tasks` → ambil semua task
- `POST /api/tasks` → tambah task baru
- `PUT /api/tasks/:id` → update task
- `DELETE /api/tasks/:id` → hapus task

## 🧪 Testing API
Gunakan file `requests.http` (VS Code REST Client) atau Thunder Client.

## ☁️ Deploy ke Vercel
1. Push project ini ke GitHub.
2. Buka [Vercel](https://vercel.com), import repository GitHub ini.
3. Deploy → otomatis menggunakan `vercel.json`.
4. API akan tersedia di URL Vercel-mu (misal: `https://your-app.vercel.app/api/tasks`).

