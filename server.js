const http = require('http');

let todos = [
  { id: 1, text: 'Learn SpecToShip', done: false }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  
  if (req.method === 'GET' && req.url === '/api/todos') {
    res.writeHead(200);
    res.end(JSON.stringify(todos));
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: 'Not found' }));
  }
});

server.listen(3000, () => console.log('Server on port 3000'));
