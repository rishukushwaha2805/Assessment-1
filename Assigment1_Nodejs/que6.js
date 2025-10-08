// Import the 'http' module
const http = require('http');

// Define the hostname and port
const hostname = 'localhost';
const port = 5000;

// Create the server
const server = http.createServer((req, res) => {
  // Check if the requested URL and method match
  if (req.url === '/user' && req.method === 'GET') {
    // Set response header to JSON
    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');

    // Create response data
    const user = {
      name: 'Amit',
      age: 25
    };

    // Send JSON response
    res.end(JSON.stringify(user));
  } else {
    // Handle other routes
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ message: 'Not Found' }));
  }
});

// Start the server
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});