import { UrlService } from '../services/urlService';

describe('URL Service Tests', () => {
  test('should create a URL with custom slug', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'test123'
    });

    expect(url.originalUrl).toBe('https://example.com');
    expect(url.shortCode).toBe('test123');
    expect(url.visits).toBe(0);
  });

  test('should create a URL with auto-generated slug', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com'
    });

    expect(url.originalUrl).toBe('https://example.com');
    expect(url.shortCode).toBeDefined();
    expect(url.shortCode.length).toBeGreaterThanOrEqual(6);
  });

  test('should find URL by short code', async () => {
    // Create a URL first
    await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'findme'
    });

    const foundUrl = await UrlService.getUrlByShortCode('findme');
    
    expect(foundUrl).toBeDefined();
    expect(foundUrl!.originalUrl).toBe('https://example.com');
    expect(foundUrl!.visits).toBe(1); // Should be incremented
  });

  test('should return null for non-existent short code', async () => {
    const foundUrl = await UrlService.getUrlByShortCode('nonexistent');
    expect(foundUrl).toBeNull();
  });

  test('should record visit logs', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'visitor'
    });

    const visitLog = await UrlService.recordVisit(url.id, {
      ipAddress: '192.168.1.1',
      userAgent: 'Test Browser'
    });

    expect(visitLog.urlId).toBe(url.id);
    expect(visitLog.ipAddress).toBe('192.168.1.1');
    expect(visitLog.userAgent).toBe('Test Browser');
  });

  test('should get URL stats', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'stats'
    });

    await UrlService.recordVisit(url.id, {
      ipAddress: '192.168.1.1',
      userAgent: 'Test Browser'
    });

    const stats = await UrlService.getUrlStats('stats');
    
    expect(stats.id).toBe(url.id);
    expect(stats.shortCode).toBe('stats');
  });

  test('should throw error for invalid URL', async () => {
    await expect(UrlService.createShortUrl({
      originalUrl: 'invalid-url'
    })).rejects.toThrow('Invalid URL provided');
  });

  test('should throw error for duplicate custom slug', async () => {
    await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'duplicate'
    });

    await expect(UrlService.createShortUrl({
      originalUrl: 'https://example2.com',
      customSlug: 'duplicate'
    })).rejects.toThrow('Custom slug is already taken');
  });
});
