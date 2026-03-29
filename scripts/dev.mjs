import { spawn } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

const jsonServer = require('json-server');
const app = jsonServer.create();
const router = jsonServer.router(path.join(__dirname, '../db.json'));
app.use(jsonServer.defaults({ logger: true }));
app.use(router);
const httpServer = app.listen(3001, () => {
  console.log('[json-server] Running at http://localhost:3001');
});

const vite = spawn(
  process.execPath,
  [path.join(__dirname, '../node_modules/vite/bin/vite.js')],
  { stdio: 'inherit', cwd: path.join(__dirname, '..') }
);

const killAll = () => {
  httpServer.close();
  vite.kill();
};
process.on('SIGINT', killAll);
process.on('SIGTERM', killAll);
vite.on('exit', (code) => process.exit(code ?? 0));
