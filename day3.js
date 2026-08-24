// Import the built-in HTTP module
const http = require('http');

// Create the HTTP server
const server = http.createServer((req, res) => {
    
    // Set the status code and custom response headers
    res.writeHead(2, {
        'Content-Type': 'text/plain',
        'X-Custom-Header': 'MyServerHeader'
    });

    // Send the response body and end the request
    res.end('Hello World');
});

// The server listens on port 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
