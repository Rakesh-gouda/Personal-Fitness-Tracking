# Fitness Tracking App

A full-stack fitness tracking project built as a **single GitHub repository** divided into **5 parts**. Each part lives in its own folder so every team member can own a folder, make commits, and get GitHub contribution credit.

## Project Overview
This app lets users:
- View a fitness dashboard (summary stats)
- Log and manage workouts
- Log meals/nutrition entries
- Track progress (calories, workout totals, recent activity)

## Team Split (5 Parts)

| Part | Folder | Owner Role | What it contains |
|---|---|---|---|
| 1 | `part-1-frontend/` | Frontend UI | React (Vite) app: dashboard, workout UI, nutrition/progress UI |
| 2 | `part-2-backend/` | Backend API | Express server, app setup, middleware, API mounting |
| 3 | `part-3-database/` | Database Layer | JSON data store, seed data, read/write data helpers |
| 4 | `part-4-workout-tracking/` | Workout Feature | Workout API routes + workout service logic |
| 5 | `part-5-nutrition-progress/` | Nutrition & Progress Feature | Nutrition/progress API routes + service logic |

## How to Run (Local)

### Prerequisites
- Node.js 18+ (recommended)
- npm

### 1) Install dependencies
Open two terminals.

**Backend**
```bash
cd "D:\Fitness Tracking\part-2-backend"
npm install
npm run dev
```
Backend runs on: `http://localhost:5000`

**Frontend**
```bash
cd "D:\Fitness Tracking\part-1-frontend"
npm install
npm run dev
```
Frontend runs on: `http://localhost:5173`

> The frontend is configured to call the backend at `http://localhost:5000`.

## API Endpoints (quick reference)
- `GET /api/health` - health check
- `GET /api/dashboard` - dashboard summary
- `GET /api/workouts` - list workouts
- `POST /api/workouts` - add workout
- `DELETE /api/workouts/:id` - delete workout
- `GET /api/nutrition` - list nutrition entries
- `POST /api/nutrition` - add nutrition entry
- `DELETE /api/nutrition/:id` - delete nutrition entry
- `GET /api/progress` - progress summary

## How to Share on GitHub (so everyone's contributions count)

1. **One person creates the GitHub repo** (or an org repo) and pushes this project.
2. Add all teammates as collaborators (Repo Settings → Collaborators).
3. Each teammate clones the same repo:
   ```bash
   git clone <repo-url>
   cd Fitness-Tracking
   ```
4. Each teammate sets their Git identity (use the email linked to their GitHub account):
   ```bash
   git config user.name "Your Name"
   git config user.email "your-github-email@example.com"
   ```
5. Each teammate works on their own branch and commits changes in their folder:
   ```bash
   git checkout -b feat/part-1-ui   # example
   # make changes in your folder
   git add part-1-frontend
   git commit -m "Add dashboard UI"
   git push -u origin feat/part-1-ui
   ```
6. Open a Pull Request and merge into `main`.

### Important notes for contribution credit
- Commits count when the commit email is linked to the contributor's GitHub account.
- Merged commits on the default branch (or contributions recognized by GitHub) will show on their profile.
- Each person should make real commits (code, docs, fixes) in their assigned folder.

## Suggested folder ownership
- Person 1: `part-1-frontend/`
- Person 2: `part-2-backend/`
- Person 3: `part-3-database/`
- Person 4: `part-4-workout-tracking/`
- Person 5: `part-5-nutrition-progress/`

## Contributors

| Contributor | GitHub | Area |
|---|---|---|
| Rashmi G | [@gsrashmi12-web](https://github.com/gsrashmi12-web) | `part-1-frontend/` — dashboard weekly goal & workout streak |
| Ranjitha | [@ranjithar9969-art](https://github.com/ranjithar9969-art) | `part-4-workout-tracking/` — workout update, filtering & stats API |
| Rakesh-gouda | [@Rakesh-gouda](https://github.com/Rakesh-gouda) | Project setup & maintenance |
| devurrashmi-ai | [@devurrashmi-ai](https://github.com/devurrashmi-ai) | `part-1-frontend/` — sortable workout history table |
| rakshanayak290-dev | [@rakshanayak290-dev](https://github.com/rakshanayak290-dev) | `part-1-frontend/` — workout search & type filter |

## Repo Structure
```text
Fitness Tracking/
├── README.md
├── .gitignore
├── package.json
├── part-1-frontend/          # React frontend
├── part-2-backend/           # Express backend
├── part-3-database/          # JSON DB + data helpers
├── part-4-workout-tracking/  # Workout feature module
└── part-5-nutrition-progress/# Nutrition & progress feature module
```
