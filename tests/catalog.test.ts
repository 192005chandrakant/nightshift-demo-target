import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app';

const app = createApp();

describe('Catalog API', () => {
  it('should return health status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });

  it('should create and list items', async () => {
    const newItem = { name: 'Test Item', tags: ['a'], isActive: true };
    const createRes = await request(app).post('/api/items').send(newItem);
    expect(createRes.status).toBe(201);
    
    const listRes = await request(app).get('/api/items');
    expect(listRes.status).toBe(200);
    expect(listRes.body.length).toBeGreaterThan(0);
  });
});
