const express = require('express');
const app = express();
app.use(express.json());
let students=[
    {id:1,name:"Anivaran",age:20},
    {id:2,name:"Sheeraz",age:22},
    {id:3,name:"Aviral",age:21}
];
app.get('/students',(req,res)=>{
    res.json(students);
});
app.post('/students',(req,res)=>{
    const {name, age} = req.body;
    if (typeof name !== 'string' || name.trim() === '' || !Number.isInteger(age) || age < 0) {
        return res.status(400).json({error: 'name and a non-negative integer age are required'});
    }
    const student = {
        id: students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name: name.trim(),
        age
    };
    students.push(student);
    res.status(201).json(student);
});
app.put('/students/:id',(req,res)=>{
    const id=Number.parseInt(req.params.id, 10);
    const student=students.find(s=>s.id===id);
    if (!student) {
        return res.status(404).json({error: 'Student not found'});
    }
    const {name, age} = req.body;
    if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
        return res.status(400).json({error: 'name must be a non-empty string'});
    }
    if (age !== undefined && (!Number.isInteger(age) || age < 0)) {
        return res.status(400).json({error: 'age must be a non-negative integer'});
    }
    if (name !== undefined) student.name = name.trim();
    if (age !== undefined) student.age = age;
    res.json(student);
});
app.delete('/students/:id',(req,res)=>{
    const id=Number.parseInt(req.params.id, 10);
    const studentIndex=students.findIndex(s=>s.id===id);
    if (studentIndex === -1) {
        return res.status(404).json({error: 'Student not found'});
    }
    students.splice(studentIndex, 1);
    res.status(204).send();
});
app.listen(8008,()=>{
    console.log('Server is running on http://localhost:8008');
});