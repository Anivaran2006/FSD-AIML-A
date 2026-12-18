const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
//Home Route
app.get('/', (req, res) => {
    const homePage = path.join(__dirname, 'pages', 'home.html');

    fs.readFile(homePage, (err, data) => {
        if (err) {
            console.error('Could not load home page:', err);
            res.status(500).send('Could not load home page');
            return;
        }

        res.send(data);
    });
});

const server = app.listen(8000, () => {
    console.log('Server is running at http://localhost:8000');
});

server.on('error', (err) => {
    console.error('Could not start server:', err.message);
    process.exitCode = 1;
});