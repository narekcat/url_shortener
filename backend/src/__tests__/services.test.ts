import { sequelize } from '../config/database';
import { UrlService } from '../services/urlService';

describe('Database Service', () => {
  test('should establish database connection', async () => {
    try {
      await sequelize.authenticate();
      expect(true).toBe(true);
    } catch (error) {
      fail('Database connection failed');
    }
  });
});

describe('URL Service', () => {
  test('should create a URL with custom slug', async () => {
    const urlData = {
      originalUrl: 'https://example.com',
      customSlug: 'test123'
    };

    const url = await UrlService.createShortUrl(urlData);

    expect(url.originalUrl).toBe(urlData.originalUrl);
    expect(url.shortCode).toBe(urlData.customSlug);
    expect(url.visits).toBe(0);
    expect(url.isActive).toBe(true);
  });

  test('should create a URL with auto-generated slug', async () => {
    const urlData = {
      originalUrl: 'https://example.com'
    };

    const url = await UrlService.createShortUrl(urlData);

    expect(url.originalUrl).toBe(urlData.originalUrl);
    expect(url.shortCode).toBeDefined();
    expect(url.shortCode.length).toBeGreaterThan(0);
  });

  test('should get all URLs', async () => {
    await UrlService.createShortUrl({
      originalUrl: 'https://example1.com',
      customSlug: 'srv-test1'
    });
    
    await UrlService.createShortUrl({
      originalUrl: 'https://example2.com', 
      customSlug: 'srv-test2'
    });

    const urls = await UrlService.getAllUrls();
    expect(urls.length).toBeGreaterThanOrEqual(2);
  });

  test('should get URL by short code', async () => {
    const urlData = {
      originalUrl: 'https://example.com',
      customSlug: 'findme123'
    };

    await UrlService.createShortUrl(urlData);
    const foundUrl = await UrlService.getUrlByShortCode('findme123');

    expect(foundUrl).toBeTruthy();
    expect(foundUrl?.originalUrl).toBe(urlData.originalUrl);
  });

  test('should return null for non-existent short code', async () => {
    const foundUrl = await UrlService.getUrlByShortCode('nonexistent123');
    expect(foundUrl).toBeNull();
  });

  test('should update URL', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'update-test123'
    });

    const updatedUrl = await UrlService.updateUrl(url.id, {
      isActive: false,
      title: 'Test Title'
    });

    expect(updatedUrl.isActive).toBe(false);
    expect(updatedUrl.title).toBe('Test Title');
  });

  test('should delete URL', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'delete-test123'
    });

    const deleteResult = await UrlService.deleteUrl(url.id);
    expect(deleteResult).toBe(1);

    // Verify it's deleted
    const foundUrl = await UrlService.getUrlByShortCode('delete-test123');
    expect(foundUrl).toBeNull();
  });

  test('should get URL stats', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'stats-test123'
    });

    const stats = await UrlService.getUrlStats('stats-test123');
    expect(stats.id).toBe(url.id);
    expect(stats.originalUrl).toBe(url.originalUrl);
    expect(stats.visits).toBe(0);
  });

  test('should record visit', async () => {
    const url = await UrlService.createShortUrl({
      originalUrl: 'https://example.com',
      customSlug: 'visit-test123'
    });

    const visitData = {
      userAgent: 'Test Browser',
      ipAddress: '127.0.0.1',
      referer: 'https://test.com'
    };

    const visitLog = await UrlService.recordVisit(url.id, visitData);
    expect(visitLog.urlId).toBe(url.id);
    expect(visitLog.userAgent).toBe(visitData.userAgent);
  });
});
