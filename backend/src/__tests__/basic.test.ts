import { Url } from '../models/Url';

describe('Basic Model Tests', () => {
  test('should create a URL', async () => {
    const url = await Url.create({
      originalUrl: 'https://example.com',
      shortCode: 'test123'
    });

    expect(url.originalUrl).toBe('https://example.com');
    expect(url.shortCode).toBe('test123');
    expect(url.visits).toBe(0);
  });
});
