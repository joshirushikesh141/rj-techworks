# RJTechWorks Corporate Website

Corporate website for **RJTechWorks** (Level 3, D Block, GPRA Quarters, Pradhikaran Nigdi, Pune 411044, Maharashtra, India), built with React.js, HTML5, CSS3, and Vite for static deployment on GitHub Pages.

## Repository Structure

```
rjtechworks/
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
└── frontend/                      # React.js + Vite Web Client
    ├── src/                       # Components, Pages, Styles
    ├── index.html                 # SEO Optimized Entry Point
    ├── package.json               # Frontend Dependencies
    └── vite.config.js             # Configured with base: './' for GitHub Pages
```

## Run Locally

```powershell
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build for Production

```powershell
cd frontend
npm run build
```

The production static files are generated in `frontend/dist`.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will automatically build `frontend/` and publish `frontend/dist` to GitHub Pages on every push to `main`.
