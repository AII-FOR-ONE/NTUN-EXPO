import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg', '.pdf':'application/pdf', '.json':'application/json; charset=utf-8' };
const server = createServer(async (req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const relative = urlPath === '/' ? 'index.html' : urlPath.slice(1);
    const candidates = [normalize(join(root, relative)), normalize(join(root, 'public', relative))];
    const candidate = candidates.find(path => path.startsWith(root));
    if (!candidate) throw new Error('Not found');
    let selected;
    for (const path of candidates) {
      if (!path.startsWith(root)) continue;
      try { const info = await stat(path); if (info.isFile()) { selected = path; break; } } catch {}
    }
    if (!selected) throw new Error('Not found');
    const body = await readFile(selected);
    res.writeHead(200, { 'Content-Type': types[extname(selected)] ?? 'application/octet-stream', 'X-Content-Type-Options':'nosniff', 'Referrer-Policy':'strict-origin-when-cross-origin', 'Cache-Control':'no-cache' });
    res.end(body);
  } catch {
    res.writeHead(404, { 'Content-Type':'text/plain; charset=utf-8' });
    res.end('Not found');
  }
});
const port = Number(process.env.PORT || 4173);
server.listen(port, '127.0.0.1', () => console.log(`NTUN Expo preview: http://127.0.0.1:${port}`));
