import axios from 'axios';
import type { 
  CreateUrlRequest, 
  CreateUrlResponse, 
  UrlsResponse, 
  UrlStatsResponse,
  UrlItem
} from '../types';

// Get API configuration from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3002';
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3002';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API service functions
export const urlService = {
  // Create a shortened URL
  async createUrl(data: CreateUrlRequest): Promise<CreateUrlResponse> {
    const response = await api.post('/urls', data);
    return response.data;
  },

  // Get all URLs
  async getAllUrls(): Promise<UrlsResponse> {
    const response = await api.get('/urls');
    return response.data;
  },

  // Get URL by ID
  async getUrlById(id: string): Promise<UrlItem> {
    const response = await api.get(`/urls/${id}`);
    return response.data;
  },

  // Update URL
  async updateUrl(id: string, data: Partial<UrlItem>): Promise<UrlItem> {
    const response = await api.put(`/urls/${id}`, data);
    return response.data;
  },

  // Delete URL
  async deleteUrl(id: string): Promise<void> {
    await api.delete(`/urls/${id}`);
  },

  // Get URL statistics
  async getUrlStats(shortCode: string): Promise<UrlStatsResponse> {
    const response = await api.get(`/urls/${shortCode}/stats`);
    return response.data;
  },

  // Toggle URL active status
  async toggleUrlStatus(id: string, isActive: boolean): Promise<UrlItem> {
    const response = await api.put(`/urls/${id}`, { isActive });
    return response.data;
  }
};

// Utility function to get full short URL
export const getShortUrl = (shortCode: string): string => {
  return `${BACKEND_URL}/${shortCode}`;
};

// Error handling utility
export const handleApiError = (error: any): string => {
  if (error.response?.data?.error) {
    return error.response.data.error;
  }
  if (error.message) {
    return error.message;
  }
  return 'An unexpected error occurred';
};
