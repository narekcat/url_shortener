import { Url } from '../models/Url';
import { VisitLog } from '../models/VisitLog';

describe('Url Model', () => {
  test('should create a URL with valid data', async () => {
    const urlData = {
      originalUrl: 'https://example.com',
      shortCode: 'abc123'
    };

    const url = await Url.create(urlData);

    expect(url.id).toBeDefined();
    expect(url.originalUrl).toBe(urlData.originalUrl);
    expect(url.shortCode).toBe(urlData.shortCode);
    expect(url.visits).toBe(0);
    expect(url.isActive).toBe(true);
    expect(url.createdAt).toBeDefined();
    expect(url.updatedAt).toBeDefined();
  });

  test('should require originalUrl and shortCode', async () => {
    const urlData = {};

    await expect(Url.create(urlData as any)).rejects.toThrow();
  });

  test('should have unique shortCode constraint', async () => {
    const urlData = {
      originalUrl: 'https://example.com',
      shortCode: 'unique123'
    };

    await Url.create(urlData);
    await expect(Url.create(urlData)).rejects.toThrow();
  });

  test('should increment visits', async () => {
    const url = await Url.create({
      originalUrl: 'https://example.com',
      shortCode: 'visit123'
    });

    await url.increment('visits');
    
    // Fetch the updated URL from database
    const updatedUrl = await Url.findByPk(url.id);
    expect(updatedUrl?.visits).toBe(1);
  });
});

describe('VisitLog Model', () => {
  let testUrl: any;

  beforeEach(async () => {
    testUrl = await Url.create({
      originalUrl: 'https://example.com',
      shortCode: 'log123'
    });
  });

  test('should create a visit log with valid data', async () => {
    const visitData = {
      urlId: testUrl.id,
      ipAddress: '127.0.0.1',
      userAgent: 'Test Agent'
    };

    const visitLog = await VisitLog.create(visitData);

    expect(visitLog.id).toBeDefined();
    expect(visitLog.urlId).toBe(testUrl.id);
    expect(visitLog.ipAddress).toBe(visitData.ipAddress);
    expect(visitLog.userAgent).toBe(visitData.userAgent);
    expect(visitLog.visitedAt).toBeDefined();
  });

  test('should require urlId', async () => {
    const visitData = {
      ipAddress: '127.0.0.1',
      userAgent: 'Test Agent'
    };

    await expect(VisitLog.create(visitData as any)).rejects.toThrow();
  });
});