# AI Resume Analyzer

A full-stack web application that analyzes resumes using OpenAI GPT-4, extracts skills, gives a score out of 100, and provides actionable feedback.

---

## Folder Structure

```
ai-resume-analyzer/
├── backend/
│   ├── middleware/
│   │   └── upload.js          # Multer file upload config
│   ├── models/
│   │   └── Resume.js          # MongoDB schema
│   ├── routes/
│   │   └── resume.js          # POST /analyze-resume, GET /results
│   ├── utils/
│   │   ├── extractText.js     # PDF + DOCX text extraction
│   │   └── analyzeResume.js   # OpenAI prompt + response parsing
│   ├── server.js              # Express app entry point
│   ├── .env.example           # Environment variable template
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── UploadZone.jsx     # Drag-and-drop file uploader
│   │   │   ├── ScoreRing.jsx      # Animated score circle
│   │   │   └── ResultsPanel.jsx   # Results display
│   │   ├── App.jsx                # Main app orchestrator
│   │   ├── main.jsx               # React entry point
│   │   └── index.css              # Tailwind + animations
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18 + Vite + Tailwind CSS      |
| Backend    | Node.js + Express                   |
| Database   | MongoDB + Mongoose                  |
| AI         | OpenAI GPT-4o API                   |
| File Upload| Multer (memory storage)             |
| PDF Parse  | pdf-parse                           |
| DOCX Parse | mammoth.js                          |
| HTTP       | Axios                               |

---

## Setup Instructions

### Prerequisites

- Node.js 18+
- MongoDB (local or [MongoDB Atlas](https://cloud.mongodb.com))
- OpenAI API key from [platform.openai.com](https://platform.openai.com/api-keys)

---

### Step 1: Clone / Download the project

```bash
# If using git:
git clone <your-repo>
cd ai-resume-analyzer
```

---

### Step 2: Set up the Backend

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your keys:
# OPENAI_API_KEY=sk-your-key-here
# MONGODB_URI=mongodb://localhost:27017/resume-analyzer
# PORT=5000
# FRONTEND_URL=http://localhost:5173

# Start backend (development mode with auto-reload)
npm run dev

# OR production mode:
npm start
```

The backend will start on **http://localhost:5000**

---

### Step 3: Set up the Frontend

Open a new terminal:

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
# No changes needed for local dev (uses Vite proxy)

# Start the dev server
npm run dev
```

The frontend will open at **http://localhost:5173**

---

### Step 4: Test the App

1. Open http://localhost:5173
2. Upload a PDF or DOCX resume
3. Click "Analyze Resume →"
4. Wait ~10-15 seconds for AI analysis
5. View your score, skills, strengths, weaknesses, and suggestions

---

## API Reference

### POST /api/analyze-resume

Upload and analyze a resume.

**Request:** `multipart/form-data`
- `resume` (file) — PDF or DOCX, max 5MB

**Response:**
```json
{
  "success": true,
  "id": "mongodb-object-id",
  "fileName": "my-resume.pdf",
  "score": 72,
  "skills": ["Python", "React", "SQL", "Docker", "Leadership"],
  "strengths": ["Clear career progression...", "Quantified impact..."],
  "weaknesses": ["No certifications listed...", "Gaps in 2021..."],
  "suggestions": ["Add metrics to your role at Company X...", "..."],
  "analyzedAt": "2024-01-15T10:30:00Z"
}
```

### GET /api/results

Returns the 10 most recent analyses (excludes raw text).

---

## Common Issues

**"Could not extract readable text from PDF"**
→ Your PDF may be a scanned image. Use a text-based PDF, or export from Word/Google Docs.

**OpenAI API errors**
→ Check your API key in `.env`. Make sure you have credits at platform.openai.com.

**MongoDB connection failed**
→ Make sure MongoDB is running locally (`mongod`), or use a MongoDB Atlas connection string.

**CORS errors**
→ Make sure `FRONTEND_URL=http://localhost:5173` is set in backend `.env`.

---

## Environment Variables

### Backend `.env`
```
OPENAI_API_KEY=sk-...
MONGODB_URI=mongodb://localhost:27017/resume-analyzer
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### Frontend `.env`
```
VITE_API_URL=/api
```

---

## Deployment

### Backend (Railway / Render / Fly.io)
1. Push `backend/` folder to GitHub
2. Connect to Railway/Render
3. Set environment variables in platform dashboard
4. Deploy

### Frontend (Vercel / Netlify)
1. Push `frontend/` folder to GitHub
2. Connect to Vercel
3. Set `VITE_API_URL=https://your-backend-url.com/api`
4. Deploy

---

## License

MIT — free to use and modify.
