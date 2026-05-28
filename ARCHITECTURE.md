# Arsitektur CS AI Bot

## 📐 System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND (React + Vite)                 │
│           (Dashboard Admin + Public Chat Interface)         │
└────────────────────┬────────────────────────────────────────┘
                     │ (HTTP/REST)
        ┌────────────┼────────────┐
        │            │            │
┌───────▼────┐ ┌────▼────┐ ┌────▼────────┐
│ Auth API   │ │Chat API │ │ Admin API   │
│ (Login)    │ │(Messages)│ │(Settings)   │
└────────────┘ └────┬────┘ └────────────┘
                    │
        ┌───────────┴──────────┐
        │                      │
   ┌────▼────────┐      ┌─────▼────────┐
   │ Gemini API  │      │ JSON Database │
   │ (AI Engine) │      │  (Local Data) │
   └─────────────┘      └───────────────┘
```

## 🏗️ Project Structure

```
cs_ai/
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── auth.js          # Auth endpoints
│   │   │   ├── chat.js          # Chat endpoints
│   │   │   └── admin.js         # Admin endpoints
│   │   ├── controllers/
│   │   │   ├── authController.js    # Auth logic
│   │   │   ├── chatController.js    # Chat logic
│   │   │   └── adminController.js   # Admin logic
│   │   ├── middleware/
│   │   │   ├── auth.js          # JWT auth
│   │   │   ├── errorHandler.js  # Error handling
│   │   │   └── validation.js    # Input validation
│   │   ├── services/
│   │   │   ├── geminiService.js # Gemini API integration
│   │   │   └── dbService.js     # Database operations
│   │   ├── utils/
│   │   │   └── logger.js        # Logging
│   │   └── index.js             # Server entry point
│   ├── data/
│   │   ├── users.json           # Users database
│   │   ├── conversations.json   # Chat history
│   │   ├── knowledgeBase.json   # KB storage
│   │   └── settings.json        # App settings
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.jsx            # Login form
│   │   │   ├── Dashboard.jsx        # Stats dashboard
│   │   │   ├── KnowledgeBase.jsx    # KB management
│   │   │   ├── ChatBox.jsx          # Chat input
│   │   │   ├── ChatMessage.jsx      # Message display
│   │   │   └── AdminDashboard.jsx   # Admin layout
│   │   ├── pages/
│   │   │   ├── AdminDashboard.jsx   # Admin page
│   │   │   └── ChatPage.jsx         # Public chat page
│   │   ├── services/
│   │   │   ├── api.js              # API client
│   │   │   └── auth.js             # Auth service
│   │   ├── styles/
│   │   │   └── Chat.css            # Chat page styles
│   │   ├── App.jsx                 # Root component
│   │   ├── App.css                 # Global styles
│   │   └── main.jsx                # Entry point
│   ├── index.html
│   ├── .env.example
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
├── setup.sh                    # Linux/macOS setup
├── setup.bat                   # Windows setup
├── INSTALLATION.md             # Install guide
├── ARCHITECTURE.md             # This file
├── README.md                   # Project overview
└── .gitignore
```

## 🔄 Data Flow

### Authentication Flow
```
1. User input (email, password)
   ↓
2. Frontend POST /api/auth/login
   ↓
3. Backend validate credentials
   ↓
4. Generate JWT token
   ↓
5. Return token to frontend
   ↓
6. Frontend store token in localStorage
   ↓
7. Token included in all subsequent requests
```

### Chat Flow
```
1. Customer message
   ↓
2. Frontend POST /api/chat/send
   ↓
3. Backend fetch Knowledge Base
   ↓
4. Create context from KB + message
   ↓
5. Send to Gemini API
   ↓
6. Gemini return AI response
   ↓
7. Save conversation to JSON
   ↓
8. Return response to frontend
   ↓
9. Display message in chat
```

## 🗄️ Database Schema (JSON)

### users.json
```json
{
  "users": [
    {
      "id": "uuid",
      "email": "user@example.com",
      "password": "bcrypt_hash",
      "name": "User Name",
      "role": "admin",
      "createdAt": "ISO_DATE"
    }
  ]
}
```

### knowledgeBase.json
```json
{
  "kb": [
    {
      "id": "uuid",
      "category": "Produk",
      "question": "Apa itu..?",
      "answer": "Jawaban lengkap...",
      "createdAt": "ISO_DATE",
      "updatedAt": "ISO_DATE"
    }
  ]
}
```

### conversations.json
```json
{
  "conversations": [
    {
      "id": "uuid",
      "sessionId": "uuid",
      "timestamp": "ISO_DATE",
      "userMessage": "Customer message",
      "aiResponse": "AI response",
      "responseTime": 1.5,
      "tokens": {
        "promptTokens": 100,
        "outputTokens": 50
      }
    }
  ]
}
```

### settings.json
```json
{
  "aiName": "CS Bot",
  "aiTone": "professional",
  "systemPrompt": "You are a helpful...",
  "createdAt": "ISO_DATE",
  "updatedAt": "ISO_DATE"
}
```

## 🔐 Security Layers

1. **Authentication**
   - JWT tokens dengan expiry
   - Password hashing dengan bcrypt
   - Secure token storage

2. **API Security**
   - CORS protection
   - Helmet security headers
   - Input validation & sanitization
   - Rate limiting (recommended)

3. **Data Protection**
   - Sensitive data in .env
   - No passwords in responses
   - Secure error messages

## 🚀 Performance Considerations

1. **Caching**
   - Frontend: localStorage untuk auth
   - Backend: KB in memory (future)
   - Gemini: Context optimization

2. **Optimization**
   - Lazy loading components
   - Minified CSS & JS
   - Efficient API calls

3. **Scalability**
   - JSON to Database migration (future)
   - Redis caching (future)
   - Load balancing (future)

## 🔄 API Response Format

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

## 🛠️ Development Workflow

1. **Backend Development**
   ```bash
   cd backend
   npm run dev
   ```

2. **Frontend Development**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Testing**
   - Use API client (Postman, Insomnia)
   - Test chat functionality
   - Verify KB operations

## 📊 Technology Stack

| Layer | Technology | Purpose |
|-------|-----------|----------|
| Frontend | React 18 | UI library |
| State | localStorage | Session management |
| Router | React Router v6 | Navigation |
| HTTP | Axios | API requests |
| Backend | Node.js + Express | Server |
| Database | JSON files | Data persistence |
| AI | Google Gemini API | NLP |
| Auth | JWT + Bcrypt | Security |
| UI Icons | Lucide React | Icons |
| Build | Vite | Frontend bundler |

## 🌐 Deployment (Future)

- Backend: Heroku, Railway, Render
- Frontend: Vercel, Netlify
- Database: PostgreSQL, MongoDB
- Storage: AWS S3
- CDN: CloudFlare

---

**Last Updated: 2026-05-28**
