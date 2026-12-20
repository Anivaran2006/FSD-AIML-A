const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

// Home route
app.get('/', (req, res) => {
    fs.readFile(path.join(__dirname, 'page', 'home.html'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');
        res.send(data);
    });
});

// About route
app.get('/about', (req, res) => {
    fs.readFile(path.join(__dirname, 'page', 'about.html'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');
        res.send(data);
    });
});

// Contact route
app.get('/contact', (req, res) => {
    fs.readFile(path.join(__dirname, 'page', 'contact.html'), 'utf8', (err, data) => {
        if (err) return res.status(500).send('Error reading file');
        res.send(data);
    });
});

// Start server
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});