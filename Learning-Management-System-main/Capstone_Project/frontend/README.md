# LearnSphere LMS — Frontend

A responsive Online Learning Management System (LMS) frontend built with **React JS**, **Vite**, **React Router**, **Axios**, and **Bootstrap 5**.

It runs completely standalone out of the box using **clearly labeled mock data** persisted in browser `localStorage`, and isolates all API calls inside `src/services/` so it can connect seamlessly to your Spring Boot backend (`backend/course-service`).

## Quick Start

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## Demo Accounts (Mock Data Mode)

All seeded accounts share the password: **`Password123`**

| Role | Email | Dashboard Route |
| --- | --- | --- |
| **Student** | `student@learnsphere.demo` | `/dashboard/student` |
| **Instructor** | `instructor@learnsphere.demo` | `/dashboard/instructor` |
| **Admin** | `admin@learnsphere.demo` | `/dashboard/admin` |

> Tip: Use the **One-Click Demo Login** buttons on the Sign In page to switch between roles quickly. Use **Reset Mock Data** in the Admin Dashboard to restore defaults.

## Folder Structure

```text
src/
├── components/     # Reusable UI components (Navbar, Footer, SidebarLayout, CourseCard, StatCard, ModalDialog, CertificateCard, etc.)
├── context/        # AuthContext and ToastContext providers + hooks
├── dashboards/     # StudentDashboard, InstructorDashboard, AdminDashboard
├── pages/          # Landing, Login, Register, Catalog, Details, Enrollment, Materials, Assignments, Quizzes, Progress, Certificates, Feedback
├── services/       # Axios client, mock data layer, and REST-ready services
├── styles/         # Custom Bootstrap-compatible theme & print styles
└── utils/          # Form validators and display formatters
```

## Connecting to the Spring Boot Backend

1. Copy `.env.example` to `.env`:
   ```env
   VITE_API_BASE_URL=http://localhost:8082/api
   VITE_USE_MOCK=false
   ```
2. Start your Spring Boot services (e.g., `backend/course-service` on port `8082`).
3. Restart `npm run dev`.

`src/services/apiClient.js` automatically attaches JWT `Authorization: Bearer <token>` headers and normalizes error responses. `src/services/courseService.js` matches `/api/courses` directly.

## Available Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Create production build in `dist/`
- `npm run preview` — Preview production build locally
- `npm run lint` — Run Oxlint checks
