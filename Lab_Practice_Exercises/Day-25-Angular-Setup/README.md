# Day 25 - Angular 19 Setup

## Project Structure Explained
- `package.json` — Angular 19 dependencies and npm scripts (`npm start`, `npm run build`).
- `angular.json` — Angular CLI build/serve configuration (`@angular-devkit/build-angular:application`).
- `tsconfig.json` & `tsconfig.app.json` — Strict TypeScript compiler & template checking config.
- `src/index.html` — Host HTML page with `<app-root></app-root>`.
- `src/main.ts` — Entry point calling `bootstrapApplication(AppComponent)`.
- `src/app/components/` — `HeaderComponent`, `HomeComponent`, `StudentComponent`, and `FooterComponent`.

## Run & Build
```powershell
npm install
npm start
npm run build
```
