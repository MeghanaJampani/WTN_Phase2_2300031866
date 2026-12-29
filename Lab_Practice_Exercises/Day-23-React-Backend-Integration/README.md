# Day 23 - React Backend Integration (Full-Stack Mini-Project)

## Structure
- `backend/` — Spring Boot 4.2.1 REST API (`http://localhost:8080/api/students`) with CORS enabled for Vite (`5173`) and Angular (`4200`), validation, search (`?q=...`), and 5 seeded sample student records.
- `frontend/` — React + Vite + Axios Student Management app with register, list, update, delete, search, loading indicator, and error alerts.

## How to Run
```powershell
# Terminal 1: Start Spring Boot backend
cd backend
mvn test
mvn spring-boot:run

# Terminal 2: Start React frontend
cd frontend
npm install
npm run dev
npm run build
```

Open `http://localhost:5173`. Set `VITE_API_URL` if pointing to another backend port.
