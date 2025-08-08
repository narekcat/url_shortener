# URL Shortener Backend

A robust Node.js backend API for the URL shortener application, built with TypeScript, Express.js, and PostgreSQL.

## 🚀 Features

- **RESTful API**: Clean and documented endpoints
- **URL Shortening**: Generate unique short codes for long URLs
- **Custom Short Codes**: Support for user-defined short codes
- **Analytics**: Track clicks and visit logs
- **Database Migrations**: Version-controlled schema changes
- **Comprehensive Testing**: Jest test coverage
- **Type Safety**: Full TypeScript implementation

## 🛠️ Tech Stack

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe development
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **Sequelize** - ORM with migrations
- **Jest** - Testing framework
- **Nodemon** - Development hot reload

## 📦 Installation

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Setup database:**
   ```bash
   # Create PostgreSQL database
   createdb url_shortener_db
   
   # Run migrations
   npm run migrate
   ```

4. **Configure database connection:**
   Update `config/config.json` with your database credentials.

## 🔧 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run test suite
- `npm run migrate` - Run database migrations
- `npm run migrate:undo` - Undo last migration
- `npm run seed` - Run database seeders

## 🗄️ Database Schema

### Models

#### User Model (`src/models/User.ts`)
```typescript
interface User {
  id: number;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}
```

#### Url Model (`src/models/Url.ts`)
```typescript
interface Url {
  id: number;
  originalUrl: string;
  shortCode: string;
  isActive: boolean;
  clickCount: number;
  userId?: number;
  createdAt: Date;
  updatedAt: Date;
}
```

#### VisitLog Model (`src/models/VisitLog.ts`)
```typescript
interface VisitLog {
  id: number;
  urlId: number;
  ipAddress: string;
  userAgent: string;
  visitedAt: Date;
}
```

## 📚 API Endpoints

### Base URL: `http://localhost:3000`

#### URL Shortening
```http
POST /api/shorten
Content-Type: application/json

{
  "originalUrl": "https://example.com/very/long/url",
  "customCode": "optional-custom-code"
}

Response:
{
  "id": 1,
  "originalUrl": "https://example.com/very/long/url",
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/abc123",
  "isActive": true,
  "clickCount": 0,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

#### Get All URLs
```http
GET /api/urls

Response:
{
  "urls": [
    {
      "id": 1,
      "originalUrl": "https://example.com",
      "shortCode": "abc123",
      "shortUrl": "http://localhost:3000/abc123",
      "isActive": true,
      "clickCount": 5,
      "createdAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "stats": {
    "totalUrls": 10,
    "activeUrls": 8,
    "totalClicks": 150
  }
}
```

#### Update URL
```http
PUT /api/urls/:id
Content-Type: application/json

{
  "isActive": true
}

Response:
{
  "id": 1,
  "originalUrl": "https://example.com",
  "shortCode": "abc123",
  "isActive": true,
  "clickCount": 5,
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### Delete URL
```http
DELETE /api/urls/:id

Response:
{
  "message": "URL deleted successfully"
}
```

#### Get URL Statistics
```http
GET /api/stats/:shortCode

Response:
{
  "shortCode": "abc123",
  "originalUrl": "https://example.com",
  "clickCount": 5,
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "recentVisits": [
    {
      "ipAddress": "192.168.1.1",
      "userAgent": "Mozilla/5.0...",
      "visitedAt": "2024-01-01T12:00:00.000Z"
    }
  ]
}
```

#### Redirect Short URL
```http
GET /:shortCode

Response: 302 Redirect to original URL
```

## 📁 Project Structure

```
backend/
├── src/
│   ├── controllers/          # Route handlers
│   │   └── urlController.ts  # URL-related endpoints
│   ├── models/              # Sequelize models
│   │   ├── index.ts         # Model exports
│   │   ├── Url.ts          # URL model
│   │   ├── User.ts         # User model
│   │   └── VisitLog.ts     # Visit log model
│   ├── routes/             # Express routes
│   │   ├── api.ts          # API routes
│   │   └── redirect.ts     # Redirect routes
│   ├── services/           # Business logic
│   │   ├── database.ts     # Database connection
│   │   └── urlService.ts   # URL business logic
│   ├── utils/              # Utility functions
│   │   ├── generateShortCode.ts # Short code generator
│   │   └── validateUrl.ts  # URL validation
│   ├── config/             # Configuration
│   │   └── database.ts     # Database config
│   ├── __tests__/          # Test files
│   │   ├── setup.ts        # Test setup
│   │   ├── basic.test.ts   # Basic tests
│   │   ├── controllers.test.ts # Controller tests
│   │   ├── models.test.ts  # Model tests
│   │   ├── services.test.ts # Service tests
│   │   └── urlService.test.ts # URL service tests
│   └── index.ts            # Application entry point
├── config/                 # Sequelize configuration
│   ├── config.js          # DB config for CLI
│   └── config.json        # DB credentials
├── migrations/             # Database migrations
│   ├── 20250807091307-create-users.js
│   ├── 20250807091346-create-urls.js
│   └── 20250807091444-create-visit-logs.js
├── models/                # Sequelize models (auto-generated)
├── seeders/              # Database seeders
├── jest.config.js        # Jest configuration
├── nodemon.json         # Nodemon configuration
├── package.json         # Dependencies and scripts
└── tsconfig.json        # TypeScript configuration
```

## 🧪 Testing

### Run Tests:
```bash
npm test
```

### Test Coverage:
- **Unit Tests**: Service and utility functions
- **Integration Tests**: Controller endpoints
- **Model Tests**: Database operations
- **API Tests**: Full request/response cycle

### Test Files:
- `basic.test.ts` - Basic application functionality
- `controllers.test.ts` - HTTP endpoint testing
- `models.test.ts` - Database model testing
- `services.test.ts` - Business logic testing
- `urlService.test.ts` - URL service specific tests

## 🔧 Configuration

### Database Configuration (`config/config.json`):
```json
{
  "development": {
    "username": "your_username",
    "password": "your_password",
    "database": "url_shortener_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  },
  "test": {
    "username": "your_username",
    "password": "your_password",
    "database": "url_shortener_test_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  },
  "production": {
    "use_env_variable": "DATABASE_URL",
    "dialect": "postgres"
  }
}
```

### Environment Variables:
```bash
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:pass@localhost:5432/db
```

## 🗄️ Database Migrations

### Available Migrations:
1. **create-users**: Creates users table
2. **create-urls**: Creates urls table with foreign key to users
3. **create-visit-logs**: Creates visit_logs table for analytics

### Migration Commands:
```bash
# Run all pending migrations
npm run migrate

# Undo last migration
npm run migrate:undo

# Undo all migrations
npm run migrate:undo:all

# Check migration status
npx sequelize-cli db:migrate:status
```

## 🔍 Short Code Generation

### Algorithm:
- **Length**: 6 characters
- **Characters**: Alphanumeric (a-z, A-Z, 0-9)
- **Uniqueness**: Database constraint ensures no duplicates
- **Custom Codes**: Supports user-defined short codes

### Example Implementation:
```typescript
function generateShortCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
```

## 📊 Analytics Features

### Visit Tracking:
- IP address logging
- User agent capture
- Timestamp recording
- Click count increment

### Statistics Endpoints:
- Total URLs created
- Active URLs count
- Total clicks across all URLs
- Individual URL statistics
- Recent visit logs

## 🚀 Production Deployment

### Build for Production:
```bash
npm run build
```

### Start Production Server:
```bash
npm start
```

### Environment Setup:
1. Set `NODE_ENV=production`
2. Configure production database
3. Set secure session secrets
4. Enable HTTPS in production

## 🐛 Error Handling

### HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `409` - Conflict (duplicate short code)
- `500` - Internal Server Error

### Error Response Format:
```json
{
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": "Additional error details"
}
```

## 📈 Performance Considerations

- **Database Indexing**: Short codes are indexed for fast lookups
- **Connection Pooling**: Sequelize handles connection management
- **Caching**: Consider Redis for frequently accessed URLs
- **Rate Limiting**: Implement to prevent abuse

## 🔒 Security Features

- **URL Validation**: Prevents malicious URL submission
- **SQL Injection Protection**: Sequelize ORM prevents SQL injection
- **Input Sanitization**: All inputs are validated and sanitized
- **CORS Configuration**: Proper cross-origin resource sharing

## 📄 License

This backend is part of the URL Shortener application.
