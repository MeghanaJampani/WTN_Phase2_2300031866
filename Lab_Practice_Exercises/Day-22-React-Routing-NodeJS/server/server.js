const http = require('http');
const fs = require('fs');
const { URL } = require('url');
const studentService = require('./studentService');

const PORT = Number(process.env.PORT) || 5000;

function sendJson(res, statusCode, payload) {
  const body = Buffer.from(JSON.stringify(payload, null, 2), 'utf8');
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': body.length,
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    });
    res.end();
    return;
  }

  const parsedUrl = new URL(req.url, `http://localhost:${PORT}`);
  const pathname = parsedUrl.pathname;

  if (pathname === '/api/health') {
    sendJson(res, 200, { status: 'UP', runtime: process.version, service: 'day-22-nodejs-server' });
    return;
  }

  // Stream raw JSON file directly to client
  if (pathname === '/api/students/stream') {
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Access-Control-Allow-Origin': '*',
    });
    fs.createReadStream(studentService.getDataFilePath()).pipe(res);
    return;
  }

  if (pathname === '/api/students') {
    const dept = parsedUrl.searchParams.get('department');
    let list = studentService.readAllStudents();
    if (dept) {
      list = list.filter((s) => s.department.toLowerCase().includes(dept.toLowerCase()));
    }
    sendJson(res, 200, list);
    return;
  }

  const detailMatch = pathname.match(/^\/api\/students\/(\d+)$/);
  if (detailMatch) {
    const student = studentService.findStudentById(detailMatch[1]);
    if (!student) {
      sendJson(res, 404, { error: `Student ${detailMatch[1]} not found` });
      return;
    }
    sendJson(res, 200, student);
    return;
  }

  const marksMatch = pathname.match(/^\/api\/students\/(\d+)\/marks$/);
  if (marksMatch) {
    const student = studentService.findStudentById(marksMatch[1]);
    if (!student) {
      sendJson(res, 404, { error: `Student ${marksMatch[1]} not found` });
      return;
    }
    sendJson(res, 200, { studentId: student.id, name: student.name, marks: student.marks });
    return;
  }

  sendJson(res, 404, { error: `Route not found: ${pathname}` });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Node.js Student HTTP Server listening on http://localhost:${PORT}`);
    console.log('Endpoints: /api/health, /api/students, /api/students/stream, /api/students/:id, /api/students/:id/marks');
  });
}

module.exports = server;
