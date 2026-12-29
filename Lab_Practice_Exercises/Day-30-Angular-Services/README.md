# Day 30 - Angular Services & Dependency Injection

## Features Implemented
- Root-injected `StudentService` (`@Injectable({ providedIn: 'root' })`).
- CRUD methods: `getStudents()`, `getStudentById()`, `addStudent()`, `updateStudent()`, `deleteStudent()`.
- Component consumes service via Angular `inject(StudentService)`.

## Run & Build
```powershell
npm install
npm start
npm run build
```
