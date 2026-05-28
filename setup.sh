#!/bin/bash

echo "🚀 Starting CS AI Bot Setup..."

# Color codes
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check Node.js
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js tidak terinstall${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js ${NC}$(node -v)"

# Setup Backend
echo -e "${YELLOW}📦 Setting up Backend...${NC}"
cd backend
npm install
cp .env.example .env

echo -e "${YELLOW}⚠️  PENTING: Edit backend/.env dan masukkan GEMINI_API_KEY Anda${NC}"
echo "Dapatkan API Key dari: https://makersuite.google.com/app/apikey"

cd ..

# Setup Frontend
echo -e "${YELLOW}📦 Setting up Frontend...${NC}"
cd frontend
npm install
cp .env.example .env.local

cd ..

echo ""
echo -e "${GREEN}✅ Setup selesai!${NC}"
echo ""
echo -e "${YELLOW}📝 Langkah selanjutnya:${NC}"
echo "1. Edit backend/.env dan masukkan GEMINI_API_KEY"
echo "2. Terminal 1: cd backend && npm run dev"
echo "3. Terminal 2: cd frontend && npm run dev"
echo ""
echo "Backend: http://localhost:3000"
echo "Frontend: http://localhost:5173"
