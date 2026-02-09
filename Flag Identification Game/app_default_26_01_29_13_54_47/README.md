# FlagID - Flag Identification Competitions (React)

Simple React app for practicing flag identification. All data is stored in browser localStorage; no backend.

Features:
- Register / Login with mock authentication stored in localStorage
- Protected routes for dashboard and competition runner (React Router v6)
- Preloaded mock competitions with flag images
- Create custom competitions (uses mock question templates)
- Quiz runner with per-question feedback and final score
- Responsive UI using Tailwind CSS
- All data persisted in browser localStorage (no server)

Prerequisites:
- Node.js 16+ and npm
- (Optional) yarn if you prefer

Installation:
1. Install dependencies
    npm install

2. Start development server
    npm start

3. Open in your browser
    http://localhost:3000

Build for production:
    npm run build

Project structure highlights:
- Main entry: `src/index.js`
- App routes: `src/App.js` (React Router v6)
- Auth context: `src/contexts/AuthContext.js` (localStorage keys: "auth_user", "flag_app_users")
- Competitions context: `src/contexts/CompetitionContext.js` (localStorage key: "competitions_data")
- Mock data: `src/data/mockCompetitions.js`
- Tailwind CSS config: `tailwind.config.js`, `postcss.config.js`

LocalStorage keys used:
- `auth_user` — stores currently logged-in user object {id,name,email}
- `flag_app_users` — array of registered users {id,name,email,password}
- `competitions_data` — array of competitions and questions

Configuration:
- No required environment variables to run the app.
- Optional: you can copy `env.example` to `.env` and set `REACT_APP_TITLE` (not required).

Usage:
1. Register a new user at /register (name, email, password)
2. After registering, you'll be redirected to the dashboard which lists competitions
3. Start a competition to begin the quiz. Click options to answer; feedback is shown immediately.
4. Create a competition via the "Create Competition" button (or navigate from Home using "Create Competition" CTA).
5. All competitions you create are persisted to localStorage.

Testing:
- A basic test is included. Run:
    npm test

Troubleshooting:
- Blank page / build issues:
  - Ensure Node.js and npm versions are compatible (Node 16+).
  - Delete `node_modules` and run `npm install` again.
- Tailwind CSS not applying:
  - Confirm PostCSS and Tailwind are installed (they are declared in package.json).
  - Ensure your start/build runs via react-scripts so PostCSS processing occurs.
- Images not loading:
  - The app uses flag images from https://flagcdn.com. If images don't load, check network or try another network.
- LocalStorage cleared:
  - All user accounts, competitions, and progress are stored in localStorage. Clearing browser storage will remove data.

Notes:
- This project is intentionally client-only for simplicity and educational purposes.
- Do not use this for production authentication as passwords are stored in plain text in localStorage.

Docker (optional):
- A simple Dockerfile is included (build + nginx). Build the image and run to serve the production build.

If you want additional features (timed rounds, leaderboards, more competitions), I can add them.
