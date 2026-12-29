# Day 15 - React Setup with Vite

## Exercise 1: Node.js & npm Installation
1. Download Node.js LTS (v20.x) from https://nodejs.org/.
2. Verify installation:
```powershell
node -v
npm -v
```

## Exercise 2: Create React App with Vite
```powershell
npm create vite@latest day-15-react-setup -- --template react
cd day-15-react-setup
npm install
npm run dev
```

## Exercise 3: Project Structure Explained
- **`package.json`:** Lists project metadata, scripts (`dev`, `build`, `preview`), and dependencies (`react`, `react-dom`, `vite`).
- **`public/`:** Static assets served directly at `/` without bundling (favicon, images).
- **`src/`:** Application source code (components, CSS, hooks).
- **`src/main.jsx`:** Entry point that mounts `<App />` into `<div id="root">` in `index.html`.
- **`src/App.jsx`:** Root React component composing the UI (`<Welcome />`).

## Exercise 4: Welcome Component
Displays Aarav Sharma's student details inside `src/components/Welcome.jsx`.

## Run & Build
```powershell
npm install
npm run dev
npm run build
```

## Screenshots
Save real screenshots of `node -v`, browser output, and `npm run build` in `screenshots/`.
