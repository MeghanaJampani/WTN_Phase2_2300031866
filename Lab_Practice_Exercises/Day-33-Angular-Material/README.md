# Day 33 - Angular Material Student Management Dashboard

## Material Components Implemented
- `MatToolbar` (app header + sidenav toggle + Add Student CTA)
- `MatSidenav` & `MatNavList` (dashboard navigation drawer)
- `MatTable` (student CRUD table)
- `MatPaginator` & `MatSort` (pagination & column sorting)
- `MatFormField` & `MatInput` (search filter + modal form fields)
- `MatButton` (actions)
- `MatDialog` (`StudentDialogComponent` for Create / Edit)

## REST API Integration
Connects to `http://localhost:8080/api/students` (`GET`, `POST`, `PUT`, `DELETE`).
Includes a graceful local preview fallback if the Spring Boot backend is not currently running.

## Run & Build
```powershell
npm install
npm start
npm run build
```
