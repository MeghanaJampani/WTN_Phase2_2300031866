const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'data', 'students.json');

function readAllStudents() {
  const rawBuffer = fs.readFileSync(DATA_FILE); // Returns a Buffer
  return JSON.parse(rawBuffer.toString('utf8'));
}

function findStudentById(id) {
  return readAllStudents().find((s) => s.id === Number(id)) || null;
}

function getDataFilePath() {
  return DATA_FILE;
}

module.exports = {
  readAllStudents,
  findStudentById,
  getDataFilePath,
};
