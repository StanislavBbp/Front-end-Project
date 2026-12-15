import { sendJson } from './_lib/data.js';

// The Vercel file system is read-only, so the message is not saved to db.json:
// the function checks the required fields and returns the created record, like json-server does.
export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }
  const message = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
  const missing = ['name', 'email', 'topic', 'message'].filter((field) => !String(message[field] ?? '').trim());
  if (missing.length) {
    return sendJson(res, 400, { error: `Missing fields: ${missing.join(', ')}` });
  }
  return sendJson(res, 201, { id: Date.now(), ...message });
}
