# 🚀 Lead Scoring Backend (Node.js + Express + MongoDB + Gemini API)

## 📖 Project Overview
This backend service processes B2B leads against a given **offer**, scoring them based on:
1. **Rule Layer** (max 50 points) → Role relevance, Industry match, Data completeness  
2. **AI Layer** (max 50 points) → Intent classification via **Google Gemini API**  

The result is a **lead score (0–100)** with reasoning for decision-making.

---

## 🏗️ Tech Stack
- **Backend:** Node.js, Express.js  
- **Database:** MongoDB (Mongoose)  
- **AI Integration:** Google Gemini API  
- **Containerization:** Docker  
- **Deployment:** Vercel (serverless)  
- **Testing:** Jest (unit tests for rule engine)  

---
## 📌 API Routes

### Offer Routes
- `POST /offer` → Create a new offer  

### Lead Routes
- `POST /leads/upload` → Upload leads via CSV  

### Scoring Routes
- `POST /score` → Run scoring pipeline (Rule + AI layer)  
- `GET /score/results` → Fetch scored leads as JSON  
- `GET /score/export` → Export scored leads as CSV  

---

## ⚙️ Setup Instructions

### 1. Clone Repo
```bash
git clone https://github.com/Sarfarazshaikh08/backend-gemini-scorer.git
cd backend-gemini-scorer
```
### 2. Install Dependencies
```bash
npm install
```
### 3. Environment Variables
Copy .env.example → .env and fill values:
```bash
MONGO_URI=mongodb+srv://<user>:<pass>@cluster0.mongodb.net/gemini_scorer
GOOGLE_API_KEY=your_google_api_key
GEMINI_MODEL=gemini-1.5-flash
PORT=3000
```
### 4. Run Server
```bash
npm run dev   # local dev (nodemon)
npm start     # production
```

---
## 📂 Included Files
- **sample_leads.csv:** Example leads file you can upload to test the pipeline.

- **backend-gemini-scorer.postman_collection.json:** Postman collection with all API endpoints for quick testing.

---

## 🎯 Features Checklist
### Offer API
### Leads Upload API
### Scoring Pipeline (Rule + AI)
### Results API (JSON)
### Export API (CSV)
### Unit Tests (Rule Engine)
### Dockerfile
### Vercel Deployment
### Sample CSV + Postman Collection included
