import request from 'supertest';
import express from 'express';
import { UrlController } from '../controllers/urlController';

const app = express();
app.use(express.json());

// Set up routes
app.post('/api/urls', UrlController.createShortUrl);
app.get('/api/urls', UrlController.getAllUrls);
app.get('/api/urls/:shortCode/stats', UrlController.getUrlStats);
app.put('/api/urls/:id', UrlController.updateUrl);
app.delete('/api/urls/:id', UrlController.deleteUrl);

describe('URL Controller', () => {
  let createdUrlId: string;

  test('should create a shortened URL', async () => {
    const response = await request(app)
      .post('/api/urls')
      .send({
        url: 'https://example.com',
        customSlug: 'controller-test'
      });

    expect(response.status).toBe(201);
    expect(response.body.originalUrl).toBe('https://example.com');
    expect(response.body.shortCode).toBe('controller-test');
    expect(response.body.id).toBeDefined();
    
    createdUrlId = response.body.id;
  });

  test('should return 400 for missing URL', async () => {
    const response = await request(app)
      .post('/api/urls')
      .send({});

    expect(response.status).toBe(400);
    expect(response.body.error).toBe('URL is required');
  });

  test('should get all URLs', async () => {
    const response = await request(app)
      .get('/api/urls');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
  });

  test('should update URL', async () => {
    const response = await request(app)
      .put(`/api/urls/${createdUrlId}`)
      .send({
        isActive: false,
        title: 'Updated Title'
      });

    expect(response.status).toBe(200);
    expect(response.body.isActive).toBe(false);
    expect(response.body.title).toBe('Updated Title');
  });

  test('should get URL statistics', async () => {
    const response = await request(app)
      .get('/api/urls/controller-test/stats');

    expect(response.status).toBe(200);
    expect(response.body.shortCode).toBe('controller-test');
    expect(response.body.visits).toBe(0);
  });

  test('should delete URL', async () => {
    const response = await request(app)
      .delete(`/api/urls/${createdUrlId}`);

    expect(response.status).toBe(204);
  });

  test('should return 404 for non-existent URL stats', async () => {
    const response = await request(app)
      .get('/api/urls/nonexistent/stats');

    expect(response.status).toBe(404);
  });
});
