# Bundesliga Wrapped

A Spotify Wrapped-style full-stack web app for the Bundesliga season.

## Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React 18 + Vite + Framer Motion   |
| Backend    | Node.js + Express                 |
| Data       | AWS S3 (JSON files)               |
| Deployment | EC2 (backend) + S3 static (frontend) |

---

## Project Structure

```
aws-1/
├── backend/
│   ├── src/
│   │   ├── index.js          # Entry point + S3 startup check
│   │   ├── app.js            # Express app + routes
│   │   ├── routes/
│   │   │   ├── health.js     # GET /health
│   │   │   ├── season.js     # GET /api/season
│   │   │   ├── matchweeks.js # GET /api/matchweeks
│   │   │   └── moments.js    # GET /api/moments
│   │   └── services/
│   │       ├── s3Service.js  # S3 client + fetchJSON
│   │       └── dataService.js# Business logic / aggregations
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── hooks/useApi.js
│   │   ├── components/
│   │   │   ├── NavBar.jsx
│   │   │   └── MatchweekCard.jsx
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx
│   │   │   ├── SeasonOverview.jsx
│   │   │   ├── MatchweekJourney.jsx
│   │   │   └── FavouriteMoments.jsx
│   │   └── styles/global.css
│   ├── index.html
│   ├── vite.config.js
│   ├── .env.example
│   └── package.json
└── sample-data/              # Upload these to your S3 bucket
    ├── matches.json
    ├── players.json
    └── matchweeks.json
```

---

## Local Development

### 1. Backend

```bash
cd backend
cp .env.example .env
# Fill in AWS_S3_BUCKET_NAME and credentials (or use an IAM role)
npm install
npm run dev
```

Backend runs on `http://localhost:3001`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`. The Vite dev server proxies `/api` and `/health` to the backend automatically.

---

## S3 Data Setup

Upload the three JSON files from `sample-data/` to your S3 bucket under the `data/` prefix:

```
s3://your-bucket/data/matches.json
s3://your-bucket/data/players.json
s3://your-bucket/data/matchweeks.json
```

Adjust the key paths in `backend/src/services/dataService.js` if your bucket layout differs.

---

## API Endpoints

| Method | Path             | Description                        |
|--------|------------------|------------------------------------|
| GET    | `/health`        | Health check + S3 connectivity     |
| GET    | `/api/season`    | Top scorer, assister, wins         |
| GET    | `/api/matchweeks`| All matchweek cards                |
| GET    | `/api/moments`   | Favourite moment per matchweek     |

---

## Deployment

### Backend (EC2)

1. SSH into your EC2 instance.
2. Clone the repo, `cd backend`, `npm install --omit=dev`.
3. Set environment variables (use an IAM role — no hardcoded keys needed on EC2).
4. Run with `npm start` or a process manager like `pm2`.

### Frontend (S3 Static Hosting)

```bash
cd frontend
VITE_API_BASE_URL=https://your-ec2-domain.com npm run build
# Upload dist/ to your S3 static hosting bucket
aws s3 sync dist/ s3://your-frontend-bucket --delete
```

Enable static website hosting on the bucket and set `index.html` as the index document.
