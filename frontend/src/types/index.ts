// API Types
export interface CreateUrlRequest {
  url: string;
  customSlug?: string;
}

export interface CreateUrlResponse {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  createdAt: string;
}

export interface UrlItem {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  title?: string;
  visits: number;
  isActive: boolean;
  createdAt: string;
}

export interface UrlsResponse extends Array<UrlItem> {}

export interface UrlStatsResponse {
  id: string;
  originalUrl: string;
  shortCode: string;
  shortUrl: string;
  visits: number;
  createdAt: string;
  title?: string;
  isActive: boolean;
  recentVisits?: {
    visitedAt: string;
    country?: string;
    city?: string;
    referer?: string;
  }[];
}

export interface VisitLog {
  id: string;
  urlId: string;
  ipAddress?: string;
  userAgent?: string;
  referer?: string;
  country?: string;
  city?: string;
  visitedAt: string;
}

export interface ApiError {
  success: false;
  error: string;
}

// Component Props Types
export interface UrlCardProps {
  url: UrlItem;
  onDelete: (id: string) => void;
  onToggleActive: (id: string, isActive: boolean) => void;
}

export interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  color?: string;
}
