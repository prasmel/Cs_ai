# Panduan Instalasi & Setup CS AI Bot

## 📋 Prerequisites

- Node.js v18+ (download dari https://nodejs.org/)
- npm atau yarn
- Google Gemini API Key (gratis dari https://makersuite.google.com/app/apikey)

## 🚀 Quick Start (Otomatis)

### macOS / Linux
```bash
chmod +x setup.sh
./setup.sh
```

### Windows
```bash
setup.bat
```

## 📝 Manual Setup

### 1. Clone Repository
```bash
git clone https://github.com/prasmel/Cs_ai.git
cd Cs_ai
```

### 2. Setup Backend
```bash
cd backend
npm install
cp .env.example .env
```

**Edit `backend/.env`:**
```
PORT=3000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
GEMINI_API_KEY=your_gemini_api_key_here  # 👈 GANTI DENGAN API KEY ANDA
FRONTEND_URL=http://localhost:5173
AI_MODEL=gemini-pro
AI_TEMPERATURE=0.7
AI_MAX_TOKENS=1000
```

**Jalankan Backend:**
```bash
npm run dev
# Backend berjalan di http://localhost:3000
```

### 3. Setup Frontend (Terminal Baru)
```bash
cd frontend
npm install
cp .env.example .env.local
```

**Edit `frontend/.env.local` (optional, sudah ada default):**
```
VITE_API_URL=http://localhost:3000/api
```

**Jalankan Frontend:**
```bash
npm run dev
# Frontend berjalan di http://localhost:5173
```

## 🔑 Mendapatkan Google Gemini API Key

1. Buka https://makersuite.google.com/app/apikey
2. Login dengan Google Account Anda
3. Klik "Create API Key"
4. Copy API Key
5. Paste ke `backend/.env` pada `GEMINI_API_KEY`

## 📍 Akses Aplikasi

- **Frontend (Chat & Admin)**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **Health Check**: http://localhost:3000/health

## 👤 Default Credentials (Setelah Setup)

Gunakan form register untuk membuat akun admin baru. Tidak ada default credentials.

### Demo Flow:
1. Buka http://localhost:5173
2. Klik "Daftar di sini"
3. Isi form dan klik "Daftar"
4. Login dengan akun yang baru dibuat
5. Mulai tambah Knowledge Base
6. Test Chat

## 🛠️ Troubleshooting

### Port sudah digunakan
```bash
# Ganti PORT di backend/.env
PORT=3001

# Atau kill process yang menggunakan port
# macOS/Linux:
lsof -i :3000
kill -9 <PID>

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### GEMINI_API_KEY tidak valid
- Pastikan API Key sudah di-copy dengan benar
- Jangan ada spasi di awal/akhir
- Restart backend setelah mengubah `.env`

### CORS Error
- Pastikan `FRONTEND_URL` di backend/.env sesuai dengan frontend URL Anda
- Default: `http://localhost:5173`

### Database tidak tersimpan
- Pastikan folder `backend/data/` ada dan writable
- File `.json` akan dibuat otomatis di folder tersebut

## 📦 Build untuk Production

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
# Output di: frontend/dist/
```

## 🔒 Security Reminders

- ❌ JANGAN commit `.env` file
- ✅ Simpan `JWT_SECRET` dengan aman
- ✅ Gunakan HTTPS di production
- ✅ Sanitize semua input user
- ✅ Implement rate limiting

## 📚 Dokumentasi Lebih Lanjut

- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [API Documentation](./API.md) - Coming Soon

## 🆘 Butuh Bantuan?

Buat issue di GitHub atau hubungi developer.

---

**Happy Coding! 🚀**
