const http = require('http');
const app = require('./app');
const { connectDB } = require('./config/db');
const { port } = require('./config');

async function start() {
  await connectDB();
  const server = http.createServer(app);
  server.listen(port, () => {
    console.log(`[Server] running on http://localhost:${port}`);
  });
}

start().catch((err) => {
  console.error('[Server] failed to start:', err);
  process.exit(1);
});
