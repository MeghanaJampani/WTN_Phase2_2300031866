# Day 31 - Angular Routing & REST Integration

## Features Implemented
- Routes: `/home`, `/students`, `/students/:id`, `/add-student`.
- `RouterLink`, `RouterLinkActive`, `RouterOutlet`, and dynamic route parameter lookup (`ActivatedRoute`).
- `HttpClient` integrated with Spring Boot (`http://localhost:8080/api/students`).
- Explicit loading state and error handling on every request.

## Run with Spring Boot Backend
1. Start the backend from `Day-23-React-Backend-Integration/backend` (or any compatible MySQL-backed service on port `8080`, e.g., `Day-02` / `Day-07` with CORS).
2. Run Angular:
```powershell
npm install
npm start
npm run build
```
