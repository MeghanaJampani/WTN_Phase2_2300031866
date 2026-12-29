# Day 21 - React Context API & React Router

## Exercises Implemented
1. **Pages:** `HomePage`, `StudentPage`, `CoursesPage`, `AboutPage`, `LoginPage`, and protected `DashboardLayout`.
2. **React Router Navigation:** `BrowserRouter`, `Routes`, `Route`, `NavLink`, `Navigate`, and nested `<Outlet />`.
3. **Context API:**
   - `ThemeContext` (Light/Dark toggle across the shell)
   - `StudentContext` (shared student list, courses catalog, and live course enrollment)
4. **Authentication Context:** `AuthContext` (`user`, `isAuthenticated`, `login`, `logout`).
5. **Protected Student Dashboard Routes:** `ProtectedRoute` guards `/dashboard` and `/dashboard/enrollments`, redirecting unauthenticated users to `/login` and returning them after sign-in.

## Run & Build
```powershell
npm install
npm run dev
npm run build
```

## Demo Login
Any valid email + password of at least 4 characters (pre-filled: `aarav.sharma@university.edu` / `pass1234`).
