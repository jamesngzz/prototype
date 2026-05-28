# 🚀 BMAD Method Agile AI-Driven Prototype

This repository contains a full-stack web application structure initialized with the **BMad Method (BMM)**, featuring a modern **FastAPI** backend and a high-performance **Next.js** frontend styled with **Tailwind CSS v4**.

---

## 📂 Project Structure

```
prototype/
├── .claude/               # Claude Code customized BMAD skills (44 custom skills)
├── _bmad/                 # BMAD Core installer outputs, configuration, and helpers
├── _bmad-output/          # Output folder for BMM workflows
│   ├── planning-artifacts/
│   └── implementation-artifacts/
├── docs/                  # Project knowledge-base
├── backend/               # FastAPI Python service
│   ├── app/
│   │   ├── main.py        # API Entry point & routes
│   │   └── api/           # Future API endpoints
│   ├── README.md          # Backend instructions
│   └── requirements.txt   # Python dependencies
└── frontend/              # Next.js App Router UI
    ├── src/
    │   └── app/           # App routes & dashboard
    ├── README.md          # Frontend instructions
    ├── package.json       # Node dependencies (Next.js 16 + Tailwind CSS v4)
    └── tsconfig.json      # TypeScript configuration
```

---

## 🛠️ Getting Started

### 1. Backend Setup (FastAPI)

1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Set up a virtual environment & activate it:
   ```bash
   python3 -m venv venv
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the development server:
   ```bash
   uvicorn app.main:app --reload --port 8000
   ```

### 2. Frontend Setup (Next.js)

1. Navigate to the `frontend/` directory:
   ```bash
   cd ../frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Run the Next.js dev server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) to view your BMAD dashboard connected dynamically to the FastAPI backend!

---

## 🎯 BMAD Method Workflows

The workspace has been configured with 44 custom agent skills located in `.claude/skills`. You can invoke **`bmad-help`** in your AI terminal/environment anytime to get guided, context-aware instructions for:
- Writing product briefs & technical specifications
- Running scale-adaptive planning workflows
- Iteratively creating components or building tests

---

### ✨ Technology Stack Summary
- **Backend:** FastAPI, Python, Pydantic v2, Uvicorn
- **Frontend:** Next.js 16, React 19, TypeScript, Tailwind CSS v4
- **Framework Methodology:** BMAD Method Module System
