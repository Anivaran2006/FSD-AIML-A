const http = require('http');
const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>My Node Server</title>
        </head>
        <body>
            <h1>Student Registration</h1>

            <input type="text" id="name" placeholder="Enter your name">
            <button onclick="showMessage()">Click Me</button>

            <h2 id="result"></h2>

            <script>
                function showMessage() {
                    let name = document.getElementById("name").value;

                    if (name.trim() === "") {
                        document.getElementById("result").innerHTML =
                            "Please enter your name!";
                    } else {
                        document.getElementById("result").innerHTML =
                            "Hello, " + name + "! Welcome.";
                    }
                }
            </script>
        </body>
        </html>
    `);
});
server.listen(5000, () => {
    console.log("Server running at http://localhost:5000");
});
