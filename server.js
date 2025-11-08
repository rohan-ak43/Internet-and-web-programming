const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const cors = require('cors')
const path = require('path')
const app = express();
const DATA_FILE = path.join(__dirname, 'students.json');
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));
function readStudents() {
if (!fs.existsSync(DATA_FILE)) return [];
const data = fs.readFileSync(DATA_FILE, 'utf8');
return JSON.parse(data || '[]');
}
function writeStudents(data) {
fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}
app.get('/students', (req, res) => {
const students = readStudents();
res.json(students);
});
app.post('/students', (req, res) => {
const { name, marks } = req.body;
const students = readStudents();
const newStudent = {
id: Date.now(),
name,
marks: Number(marks)
};
students.push(newStudent);
writeStudents(students);
res.json(newStudent);
});
app.delete('/students/:id', (req, res) => {
const id = parseInt(req.params.id);
let students = readStudents();
students = students.filter(s => s.id !== id);
writeStudents(students);
res.json({ message: 'Deleted successfully' });
});
app.listen(3000, () => console.log(' Server running at
http://localhost:3000'));