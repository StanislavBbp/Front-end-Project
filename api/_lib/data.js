import { readFileSync } from 'node:fs';
import { join } from 'node:path';

let cachedProducts;

// Vercel does not run json-server, so the functions read the same db.json directly.
export function getProducts() {
  if (!cachedProducts) {
    const db = JSON.parse(readFileSync(join(process.cwd(), 'db.json'), 'utf-8'));
    cachedProducts = db.products ?? [];
  }
  return cachedProducts;
}

export function sendJson(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}
