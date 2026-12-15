import { describe, expect, it } from 'vitest';
import listProducts from '../../api/products/index.js';
import getProduct from '../../api/products/[id].js';
import postFeedback from '../../api/feedback.js';
import db from '../../db.json';

function call(handler, { method = 'GET', query = {}, body } = {}) {
  const res = {
    statusCode: 200,
    headers: {},
    setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
    end(payload) { this.body = payload ? JSON.parse(payload) : undefined; },
  };
  handler({ method, query, body }, res);
  return res;
}

describe('Vercel API functions', () => {
  it('returns every product from db.json', () => {
    const res = call(listProducts);
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual(db.products);
  });

  it('returns one product by id and 404 for an unknown id', () => {
    const found = call(getProduct, { query: { id: String(db.products[0].id) } });
    expect(found.statusCode).toBe(200);
    expect(found.body).toEqual(db.products[0]);
    expect(call(getProduct, { query: { id: '999' } }).statusCode).toBe(404);
  });

  it('accepts valid feedback and rejects incomplete data', () => {
    const ok = call(postFeedback, { method: 'POST', body: { name: 'Anya', email: 'a@b.kz', topic: 'order', message: 'Where is my order?' } });
    expect(ok.statusCode).toBe(201);
    expect(ok.body).toMatchObject({ name: 'Anya' });
    expect(call(postFeedback, { method: 'POST', body: { name: 'Anya' } }).statusCode).toBe(400);
  });

  it('rejects wrong HTTP methods', () => {
    expect(call(listProducts, { method: 'POST' }).statusCode).toBe(405);
    expect(call(postFeedback).statusCode).toBe(405);
  });
});
