const fs = require('fs');
const path = require('path');
const studentService = require('../studentService');

console.log('--- 1. Buffer Demo ---');
const text = 'Student Management System (Node.js Buffer Demo)';
const buf = Buffer.from(text, 'utf8');
console.log('Byte length:', buf.length);
console.log('Hex preview:', buf.subarray(0, 12).toString('hex'));
console.log('Decoded UTF-8:', buf.toString('utf8'));

console.log('\n--- 2. File System (fs) Module Demo ---');
const logDir = path.join(__dirname, '..', 'logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}
const students = studentService.readAllStudents();
const summaryPath = path.join(logDir, 'summary.txt');
const summaryText = `Generated: ${new Date().toISOString()}\nTotal students: ${students.length}\nNames: ${students.map((s) => s.name).join(', ')}\n`;
fs.writeFileSync(summaryPath, summaryText, 'utf8');
console.log('Wrote summary file:', summaryPath);
console.log('Read back:\n' + fs.readFileSync(summaryPath, 'utf8'));

console.log('--- 3. Streams Demo (Readable -> Writable) ---');
const copyPath = path.join(logDir, 'students-stream-copy.json');
const readStream = fs.createReadStream(studentService.getDataFilePath(), { encoding: 'utf8', highWaterMark: 256 });
const writeStream = fs.createWriteStream(copyPath, 'utf8');

let chunkCount = 0;
readStream.on('data', (chunk) => {
  chunkCount += 1;
  console.log(`Stream chunk #${chunkCount}: ${chunk.length} chars`);
  writeStream.write(chunk);
});

readStream.on('end', () => {
  writeStream.end();
  console.log(`Stream finished (${chunkCount} chunks copied to ${copyPath}).`);
});
