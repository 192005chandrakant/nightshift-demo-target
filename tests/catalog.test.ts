import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';
import { formatCatalogSummary, parsePositiveInt, sanitizeTag } from '../src/utils/validators';

const app = createApp();

describe('Catalog API', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('should create, get, filter, update, and delete items', async () => {
    const createRes = await request(app)
      .post('/api/items')
      .send({ name: 'Alpha Service', tags: ['core', 'api'], isActive: true });
    expect(createRes.status).toBe(201);
    const id = createRes.body.id as string;
    expect(id).toBeTruthy();

    const getRes = await request(app).get(`/api/items/${id}`);
    expect(getRes.status).toBe(200);
    expect(getRes.body.name).toBe('Alpha Service');

    const listRes = await request(app).get('/api/items?tag=core&isActive=true');
    expect(listRes.status).toBe(200);
    expect(listRes.body.some((item: { id: string }) => item.id === id)).toBe(true);

    const patchRes = await request(app)
      .patch(`/api/items/${id}`)
      .send({ isActive: false });
    expect(patchRes.status).toBe(200);
    expect(patchRes.body.isActive).toBe(false);

    const delRes = await request(app).delete(`/api/items/${id}`);
    expect(delRes.status).toBe(204);

    const missingRes = await request(app).get(`/api/items/${id}`);
    expect(missingRes.status).toBe(404);
  });

  it('should reject invalid creation payloads with 400', async () => {
    const res = await request(app).post('/api/items').send({ name: '' });
    expect(res.status).toBe(400);
  });
});

describe('Validators', () => {
  it('parses positive integers and rejects invalid strings', () => {
    expect(parsePositiveInt('42')).toBe(42);
    expect(parsePositiveInt('-1')).toBeNull();
    expect(parsePositiveInt('abc')).toBeNull();
  });

  it('sanitizes tags', () => {
    expect(sanitizeTag(' API / Gateway ')).toBe('api---gateway');
  });

  it('formats catalog summary', () => {
    expect(formatCatalogSummary([1, 2], true)).toBe('Found 2 active items.');
    expect(formatCatalogSummary([1], false)).toBe('Found 1 inactive items.');
    expect(formatCatalogSummary([1, 2, 3])).toBe('Found 3 total items.');
  });
});
