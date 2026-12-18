const express = require('express');
const fs = require('fs');

const app = express();
//Home Route
app.get('/',(req,res)=>{
    fs.readFile('./pages/home.html',(err,data)=>{
        res.send(data)
    });
});
app.listen(8000,()=>{
    console.log('Server is running at http://localhost:8000');
});