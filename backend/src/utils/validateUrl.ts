/**
 * Validate if a string is a valid URL
 * @param url The URL string to validate
 * @returns true if valid, false otherwise
 */
export function validateUrl(url: string): boolean {
  try {
    const urlObject = new URL(url);
    
    // Check if protocol is http or https
    if (!['http:', 'https:'].includes(urlObject.protocol)) {
      return false;
    }
    
    // Check if hostname exists
    if (!urlObject.hostname) {
      return false;
    }
    
    // Additional checks for suspicious patterns
    if (urlObject.hostname === 'localhost' && process.env.NODE_ENV === 'production') {
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
}

/**
 * Normalize URL by adding protocol if missing
 * @param url The URL to normalize
 * @returns Normalized URL with protocol
 */
export function normalizeUrl(url: string): string {
  // Add protocol if missing
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  
  return url;
}

/**
 * Extract domain from URL
 * @param url The URL to extract domain from
 * @returns Domain string or null if invalid
 */
export function extractDomain(url: string): string | null {
  try {
    const urlObject = new URL(url);
    return urlObject.hostname;
  } catch {
    return null;
  }
}
