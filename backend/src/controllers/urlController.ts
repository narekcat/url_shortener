import { Request, Response } from 'express';
import { UrlService } from '../services/urlService';
import { normalizeUrl } from '../utils/validateUrl';

export class UrlController {
  /**
   * Create a shortened URL
   * POST /api/urls
   */
  static async createShortUrl(req: Request, res: Response) {
    try {
      const { url, customSlug } = req.body;

      if (!url) {
        return res.status(400).json({ 
          error: 'URL is required' 
        });
      }

      // Normalize the URL
      const normalizedUrl = normalizeUrl(url);

      const shortUrl = await UrlService.createShortUrl({
        originalUrl: normalizedUrl,
        customSlug
      });

      const response = {
        id: shortUrl.id,
        originalUrl: shortUrl.originalUrl,
        shortCode: shortUrl.shortCode,
        shortUrl: `${process.env.BASE_URL}/${shortUrl.shortCode}`,
        createdAt: shortUrl.createdAt
      };

      return res.status(201).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      return res.status(400).json({ error: message });
    }
  }

  /**
   * Redirect to original URL
   * GET /:shortCode
   */
  static async redirectToOriginal(req: Request, res: Response) {
    try {
      const { shortCode } = req.params;

      if (!shortCode) {
        return res.status(400).json({ 
          error: 'Short code is required' 
        });
      }

      const urlRecord = await UrlService.getUrlByShortCode(shortCode);

      if (!urlRecord) {
        return res.status(404).json({ 
          error: 'Short URL not found' 
        });
      }

      // Record visit analytics
      const visitData: any = {};
      
      if (req.get('User-Agent')) {
        visitData.userAgent = req.get('User-Agent');
      }
      
      if (req.ip || req.connection.remoteAddress) {
        visitData.ipAddress = req.ip || req.connection.remoteAddress;
      }
      
      if (req.get('Referer')) {
        visitData.referer = req.get('Referer');
      }

      // Record visit in background (don't wait)
      UrlService.recordVisit(urlRecord.id, visitData).catch(console.error);

      // Redirect to original URL
      return res.redirect(301, urlRecord.originalUrl);
    } catch (error) {
      console.error('Redirect error:', error);
      return res.status(500).json({ 
        error: 'Internal server error' 
      });
    }
  }

  /**
   * Get all URLs
   * GET /api/urls
   */
  static async getAllUrls(req: Request, res: Response) {
    try {
      const urls = await UrlService.getAllUrls();

      const response = urls.map(url => ({
        id: url.id,
        originalUrl: url.originalUrl,
        shortCode: url.shortCode,
        shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
        visits: url.visits,
        createdAt: url.createdAt,
        title: url.title,
        isActive: url.isActive
      }));

      return res.status(200).json(response);
    } catch (error) {
      console.error('Get URLs error:', error);
      return res.status(500).json({ 
        error: 'Internal server error' 
      });
    }
  }

  /**
   * Get URL statistics
   * GET /api/urls/:shortCode/stats
   */
  static async getUrlStats(req: Request, res: Response) {
    try {
      const { shortCode } = req.params;

      if (!shortCode) {
        return res.status(400).json({ 
          error: 'Short code is required' 
        });
      }

      const stats = await UrlService.getUrlStats(shortCode);

      const response = {
        id: stats.id,
        originalUrl: stats.originalUrl,
        shortCode: stats.shortCode,
        shortUrl: `${process.env.BASE_URL}/${stats.shortCode}`,
        visits: stats.visits,
        createdAt: stats.createdAt,
        title: stats.title,
        isActive: stats.isActive,
        recentVisits: stats.visitLogs?.map(log => ({
          visitedAt: log.visitedAt,
          country: log.country,
          city: log.city,
          referer: log.referer
        }))
      };

      return res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      return res.status(404).json({ error: message });
    }
  }

  /**
   * Update URL
   * PUT /api/urls/:id
   */
  static async updateUrl(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { shortCode, isActive, title, description } = req.body;

      if (!id) {
        return res.status(400).json({ 
          error: 'URL ID is required' 
        });
      }

      const updatedUrl = await UrlService.updateUrl(id, {
        shortCode,
        isActive,
        title,
        description
      });

      const response = {
        id: updatedUrl.id,
        originalUrl: updatedUrl.originalUrl,
        shortCode: updatedUrl.shortCode,
        shortUrl: `${process.env.BASE_URL}/${updatedUrl.shortCode}`,
        visits: updatedUrl.visits,
        createdAt: updatedUrl.createdAt,
        title: updatedUrl.title,
        isActive: updatedUrl.isActive
      };

      return res.status(200).json(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Internal server error';
      return res.status(400).json({ error: message });
    }
  }

  /**
   * Delete URL
   * DELETE /api/urls/:id
   */
  static async deleteUrl(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (!id) {
        return res.status(400).json({ 
          error: 'URL ID is required' 
        });
      }

      await UrlService.deleteUrl(id);

      return res.status(204).send();
    } catch (error) {
      console.error('Delete URL error:', error);
      return res.status(500).json({ 
        error: 'Internal server error' 
      });
    }
  }
}
