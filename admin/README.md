# Blog admin app

A small standalone React app (Vite). It has its own `package.json` and build, and talks to the backend
only through the JSON API at `/api/admin/*` (code in `../backend`, routes in `../src/app/api/admin`).

- Live address: `/admin` on the website. The build output goes to `../public/admin-app`.
- Build: `npm run build:admin` from the project root (the normal `npm run build` does it first).
- Develop on its own: run the website (`npm run dev`) and then `npm run dev:admin`, open http://localhost:5173/admin-app/
