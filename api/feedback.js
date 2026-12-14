import { sendJson } from './_lib/data.js';

// На Vercel файловая система только для чтения, поэтому сообщение не сохраняется в db.json:
// функция проверяет обязательные поля и возвращает созданную запись, как json-server.
export default function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }
  const message = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body ?? {});
  const missing = ['name', 'email', 'topic', 'message'].filter((field) => !String(message[field] ?? '').trim());
  if (missing.length) {
    return sendJson(res, 400, { error: `Не заполнены поля: ${missing.join(', ')}` });
  }
  return sendJson(res, 201, { id: Date.now(), ...message });
}
