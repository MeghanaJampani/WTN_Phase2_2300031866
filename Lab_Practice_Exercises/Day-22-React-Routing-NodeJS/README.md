# Day 22 - React Nested/Dynamic Routing & Node.js HTTP Server

## Structure
- `server/` — Pure Node.js HTTP server (`server.js`), custom CommonJS module (`studentService.js`), JSON dataset (`data/students.json`), and core demos (`demos/nodeCoreDemo.js` covering **Buffer**, **Streams**, **File System**, and **Modules**).
- `client/` — React + Vite app with nested & dynamic routes (`/students`, `/students/:id`, `/students/:id/marks`).

## Run Node.js Server & Core Demos
```powershell
cd server
npm run demo    # Runs Buffer, fs, and Stream demos
npm start       # Starts HTTP server on http://localhost:5000
```

Endpoints:
- `GET http://localhost:5000/api/health`
- `GET http://localhost:5000/api/students` (optional `?department=Computer`)
- `GET http://localhost:5000/api/students/stream` (streams file directly via `fs.createReadStream().pipe(res)`)
- `GET http://localhost:5000/api/students/1`
- `GET http://localhost:5000/api/students/1/marks`

## Run React Client
```powershell
cd client
npm install
npm run dev
npm run build
```
