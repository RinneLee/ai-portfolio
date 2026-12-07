// Local preview: serves the site and runs api/chat.js the way Vercel does.
// Run: node scripts/dev-server.js   (the AI agent needs DEEPSEEK_API_KEY in a .env file)
const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const port = process.env.PORT || 3000;
try { process.loadEnvFile(path.join(root, '.env')); } catch (e) { /* no .env: the agent will say so */ }

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
};

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname === '/api/chat') {
    let body = '';
    for await (const chunk of req) body += chunk;
    try { req.body = JSON.parse(body || '{}'); } catch (e) { req.body = {}; }
    res.status = code => { res.statusCode = code; return res; };
    res.json = obj => { res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify(obj)); };
    if (!process.env.DEEPSEEK_API_KEY) {
      return res.status(503).json({ error: 'The agent needs DEEPSEEK_API_KEY in a .env file to run locally. It works on the live site.' });
    }
    return require('../api/chat.js')(req, res);
  }

  const rel = decodeURIComponent(url.pathname);
  let file = path.join(root, rel);
  // Stay inside the site folder, and never serve dotfiles such as .env or .git
  if (!file.startsWith(root) || rel.split('/').some(part => part.startsWith('.'))) {
    res.writeHead(404); return res.end('Not found');
  }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => console.log(`Preview running at http://localhost:${port}`));
