import { getProducts, sendJson } from '../_lib/data.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return sendJson(res, 405, { error: 'Method Not Allowed' });
  }
  const id = String(req.query?.id ?? '');
  const product = getProducts().find((item) => String(item.id) === id);
  return product ? sendJson(res, 200, product) : sendJson(res, 404, {});
}
