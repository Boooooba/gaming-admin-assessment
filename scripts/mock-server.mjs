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
app.listen(3001, () => {
  console.log('[json-server] Running at http://localhost:3001');
});
