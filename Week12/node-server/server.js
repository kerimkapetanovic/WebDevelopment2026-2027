import http from "node:http";

const PORT = 3000;

// Create an HTTP server
const server = http.createServer((req, res) => {
    console.log(req.method, req.url);

    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("Welcome to our Node.js server!");

    } else if (req.url === "/about" && req.method === "GET") {
        res.writeHead(200, {
            "Content-Type": "text/plain"
        });

        res.end("This is the About page.");

    } else if (req.url === "/api/users" && req.method === "GET") {
        const users = [
            { id: 1, name: "John" },
            { id: 2, name: "Anna" },
            { id: 3, name: "Mark" }
        ];

        res.writeHead(200, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify(users));

    } else {
        res.writeHead(404, {
            "Content-Type": "text/plain"
        });

        res.end("Page not found");
    }
});

// Start the server
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});