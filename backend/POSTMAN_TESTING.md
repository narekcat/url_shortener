# URL Shortener API Testing with Postman

This directory contains Postman collection and environment files for testing the URL Shortener API.

## Files Included

- `postman_collection.json` - Complete API collection with all endpoints
- `postman_environment.json` - Environment variables for development testing

## How to Import and Use

### 1. Import Collection
1. Open Postman
2. Click **Import** button (top left)
3. Select **Upload Files** tab
4. Choose `postman_collection.json`
5. Click **Import**

### 2. Import Environment
1. Click **Import** button again
2. Select **Upload Files** tab
3. Choose `postman_environment.json`
4. Click **Import**

### 3. Set Environment
1. In the top right corner, select **URL Shortener Development** from the environment dropdown
2. Make sure your server is running on `http://localhost:3002`

## Testing Flow

### Recommended Testing Order:

1. **Health Check** - Verify the server is running
2. **Create Short URL** - Creates a URL and saves short_code & url_id variables
3. **Get All URLs** - Lists all created URLs
4. **Redirect to Original URL** - Tests redirect functionality (increments visits)
5. **Get URL Statistics** - View analytics and visit logs
6. **Update URL** - Modify URL metadata
7. **Create Short URL with Custom Slug** - Test custom short codes
8. **Test Error Cases** - Invalid URLs, duplicate slugs, etc.
9. **Delete URL** - Clean up (run this last)

### Available Endpoints:

#### Core Functionality
- `GET /health` - Health check
- `POST /api/urls` - Create shortened URL
- `GET /api/urls` - List all URLs
- `GET /:shortCode` - Redirect to original URL
- `GET /api/urls/:shortCode/stats` - Get URL statistics

#### Management
- `PUT /api/urls/:id` - Update URL
- `DELETE /api/urls/:id` - Delete URL

#### Error Testing
- Invalid URL creation
- Non-existent short code access
- Duplicate custom slug creation

## Environment Variables

The environment includes these variables that are auto-populated during testing:

- `base_url` - API base URL (http://localhost:3002)
- `short_code` - Automatically set when creating URLs
- `url_id` - Automatically set when creating URLs

## Sample Request Bodies

### Create URL
```json
{
  "url": "https://www.example.com",
  "customSlug": null,
  "userId": null
}
```

### Update URL
```json
{
  "title": "My Website",
  "description": "A sample website",
  "isActive": true
}
```

## Expected Responses

### Successful URL Creation (201)
```json
{
  "id": "uuid-here",
  "originalUrl": "https://www.example.com",
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3002/abc123",
  "createdAt": "2025-08-07T12:00:00.000Z"
}
```

### URL Statistics (200)
```json
{
  "id": "uuid-here",
  "originalUrl": "https://www.example.com",
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3002/abc123",
  "visits": 5,
  "createdAt": "2025-08-07T12:00:00.000Z",
  "title": null,
  "isActive": true,
  "recentVisits": [
    {
      "visitedAt": "2025-08-07T12:05:00.000Z",
      "country": null,
      "city": null,
      "referer": null
    }
  ]
}
```

### Error Response (400/404/500)
```json
{
  "error": "Error message description"
}
```

## Notes

- The collection includes automatic variable setting via test scripts
- Redirects (301) are handled by Postman's follow redirect setting
- Visit counts increment each time you access a short URL
- URLs can be activated/deactivated for testing
- All UUIDs and short codes are automatically generated

## Troubleshooting

1. **Server not responding**: Make sure your backend is running on port 3002
2. **Database errors**: Ensure PostgreSQL is running and credentials are correct in `.env`
3. **404 errors**: Check that you've created URLs before trying to access them
4. **Variable not set**: Run "Create Short URL" request first to populate variables

Start with the Health Check endpoint to verify everything is working!
