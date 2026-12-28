const express = require('express');
const app = express();
app.use(express.json());
let Student = [
    { id: 1, name: "Anivaran", age: 20},
    { id: 2, name: "Faraz", age: 20},
    { id: 3, name: "Aviral", age: 20}
];
app.get('/Student', (req, res) => {
    res.json(Student);
});
app.post('/Student', (req, res) => {
    console.log(req.body);
    const student = req.body;
    Student.push(student);
    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});
app.put('/Student/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log(id);
    console.log(req.body);
    const student = Student.find(stu => stu.id === id);
    if (student) {
        student.name = req.body.name || student.name;
        student.age = req.body.age || student.age;
        res.json({
            message: "Student updated successfully",
            student: student
        });
    } else {
        res.status(404).json({
            message: "Student not found"
        });
    }
});
app.delete('/Student/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = Student.findIndex(stu => stu.id === id);
    if (index !== -1) {
        Student.splice(index, 1);
        res.json({
            message: "Student deleted successfully"
        });
    } else {
        res.status(404).json({
            message: "Student not found"
        });
    }
});
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
