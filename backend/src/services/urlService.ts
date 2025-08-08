import { Url, VisitLog, UrlCreationAttributes, VisitLogCreationAttributes } from '../models';
import { generateShortCode } from '../utils/generateShortCode';
import { validateUrl } from '../utils/validateUrl';
import { Op } from 'sequelize';

export interface CreateUrlData {
  originalUrl: string;
  customSlug?: string;
}

export interface UrlStats {
  id: string;
  originalUrl: string;
  shortCode: string;
  visits: number;
  createdAt: Date;
  title?: string | null;
  isActive: boolean;
  visitLogs?: Array<VisitLog>;
}

export class UrlService {
  /**
   * Create a shortened URL
   */
  static async createShortUrl(data: CreateUrlData) {
    const { originalUrl, customSlug } = data;

    // Validate the original URL
    if (!validateUrl(originalUrl)) {
      throw new Error('Invalid URL provided');
    }

    // Generate or use custom short code
    let shortCode = customSlug;
    if (!shortCode) {
      shortCode = await this.generateUniqueShortCode();
    } else {
      // Check if custom slug is available
      const existing = await Url.findOne({
        where: { shortCode }
      });
      if (existing) {
        throw new Error('Custom slug is already taken');
      }
    }

    // Create the URL record
    const createData: UrlCreationAttributes = {
      originalUrl,
      shortCode,
    };

    const url = await Url.create(createData);

    return url;
  }

  /**
   * Get original URL by short code
   */
  static async getUrlByShortCode(shortCode: string) {
    const url = await Url.findOne({
      where: { 
        shortCode,
        isActive: true 
      }
    });

    if (!url) {
      return null;
    }

    // Increment visit count
    await url.increment('visits');

    return url;
  }

  /**
   * Record a visit log
   */
  static async recordVisit(urlId: string, visitData: {
    userAgent?: string;
    ipAddress?: string;
    referer?: string;
    country?: string;
    city?: string;
  }) {
    const logData: VisitLogCreationAttributes = {
      urlId,
      ...visitData
    };

    return await VisitLog.create(logData);
  }

  /**
   * Get all URLs
   */
  static async getAllUrls(): Promise<UrlStats[]> {
    const urls = await Url.findAll({
      attributes: [
        'id',
        'originalUrl',
        'shortCode',
        'visits',
        'createdAt',
        'title',
        'isActive',
      ],
      order: [['createdAt', 'DESC']]
    });

    return urls.map(url => url.toJSON()) as UrlStats[];
  }

  /**
   * Get URL statistics
   */
  static async getUrlStats(shortCode: string): Promise<UrlStats> {
    const url = await Url.findOne({
      where: { shortCode },
      include: [
        {
          model: VisitLog,
          as: 'visitLogs',
          attributes: [
            'visitedAt',
            'country',
            'city',
            'referer',
          ],
          order: [['visitedAt', 'DESC']],
          limit: 100 // Last 100 visits
        }
      ]
    });

    if (!url) {
      throw new Error('URL not found');
    }

    return url;
  }

  /**
   * Update URL (toggle active status, update custom slug, etc.)
   */
  static async updateUrl(id: string, data: {
    shortCode?: string;
    isActive?: boolean;
    title?: string;
    description?: string;
  }) {
    // If updating shortCode, check availability
    if (data.shortCode) {
      const existing = await Url.findOne({
        where: { 
          shortCode: data.shortCode,
          id: { [Op.ne]: id } // Sequelize operator syntax
        }
      });
      if (existing) {
        throw new Error('Short code is already taken');
      }
    }

    const [affectedRows] = await Url.update(data, {
      where: { id },
      returning: true
    });

    if (affectedRows === 0) {
      throw new Error('URL not found');
    }

    // Return updated URL
    const updatedUrl = await Url.findByPk(id);
    if (!updatedUrl) {
      throw new Error('URL not found after update');
    }

    return updatedUrl;
  }

  /**
   * Delete URL
   */
  static async deleteUrl(id: string) {
    const deletedRows = await Url.destroy({
      where: { id }
    });

    if (deletedRows === 0) {
      throw new Error('URL not found');
    }

    return deletedRows;
  }

  /**
   * Generate a unique short code
   */
  private static async generateUniqueShortCode(): Promise<string> {
    let shortCode: string;
    let attempts = 0;
    const maxAttempts = 10;

    do {
      shortCode = generateShortCode();
      const existing = await Url.findOne({
        where: { shortCode }
      });
      
      if (!existing) {
        break;
      }
      
      attempts++;
      if (attempts >= maxAttempts) {
        throw new Error('Failed to generate unique short code');
      }
    } while (true);

    return shortCode;
  }
}
