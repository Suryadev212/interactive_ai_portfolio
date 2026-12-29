# Interactive AI Portfolio

A dark, responsive React portfolio with clickable skill cards, project case studies and a FastAPI-powered AI recruiter assistant.

## Requirements
- Node.js LTS
- Python 3.10+
- Git

## Run frontend locally
```bash
cd frontend
npm install
npm run dev
```
Open the local URL shown by Vite (normally http://localhost:5173).

## Run backend locally
```bash
cd backend
python -m venv .venv
# Windows PowerShell:
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:OPENAI_API_KEY="your-api-key"
uvicorn main:app --reload --port 8000
```

For local full-stack chat testing, create `frontend/.env` with:
```text
VITE_API_URL=http://localhost:8000
```
Restart the Vite dev server after changing `.env`.

## Push to GitHub
From the repository root:
```bash
git add .
git commit -m "Add interactive portfolio starter"
git push origin main
```

## Render deployment
### Frontend: Static Site
- Root Directory: `frontend`
- Build Command: `npm install && npm run build`
- Publish Directory: `dist`
- Environment Variable: `VITE_API_URL=https://YOUR-BACKEND.onrender.com`

### Backend: Web Service
- Root Directory: `backend`
- Build Command: `pip install -r requirements.txt`
- Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- Environment Variables:
  - `OPENAI_API_KEY`: your secret API key
  - `FRONTEND_ORIGIN`: your Render static-site URL
  - `OPENAI_MODEL`: `gpt-4.1-mini` (or another model available to your API account)

Deploy the backend first, then set `VITE_API_URL` on the frontend and redeploy the frontend.

## Important before sharing with recruiters
Review every profile and project statement. Replace generic or draft descriptions with precise, approved details. Add your real LinkedIn URL, email address and resume link. Do not commit API keys or confidential employer/client information.
