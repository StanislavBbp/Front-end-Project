import { getProducts, sendJson } from '../_lib/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }
  return sendJson(res, 200, getProducts());
}
