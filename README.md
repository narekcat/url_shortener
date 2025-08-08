# URL Shortener Application

A full-stack URL shortener application with analytics, built with React, Node.js, TypeScript, and PostgreSQL.

## 🌟 Overview

This application allows users to shorten long URLs into memorable short links, track click analytics, and manage their shortened URLs through a modern web interface.

## 🚀 Features

### Core Features:
- **URL Shortening**: Convert long URLs into short, shareable links
- **Custom Short Codes**: Create memorable custom short codes
- **Click Analytics**: Track and display click statistics
- **URL Management**: Activate/deactivate and delete URLs
- **Visit Logging**: Detailed logs of all URL visits

### Technical Features:
- **Full-Stack TypeScript**: Type-safe development across frontend and backend
- **Real-time Updates**: Live dashboard with auto-refresh
- **Responsive Design**: Mobile-first UI with Bootstrap
- **RESTful API**: Clean and documented API endpoints
- **Database Migrations**: Sequelize ORM with version control
- **Comprehensive Testing**: Jest test suites for all components

## 🛠️ Tech Stack

### Frontend:
- **React 19** with TypeScript
- **Vite** for fast development and building
- **Bootstrap 5** + React Bootstrap for UI
- **TanStack Query** for state management
- **Axios** for API communication
- **React Hot Toast** for notifications

### Backend:
- **Node.js** with TypeScript
- **Express.js** web framework
- **PostgreSQL** database
- **Sequelize** ORM with migrations
- **Jest** for testing
- **Nodemon** for development

## 📦 Installation

### Prerequisites:
- Node.js (v18 or higher)
- PostgreSQL (v13 or higher)
- npm or yarn

### 1. Clone the Repository:
```bash
git clone <repository-url>
cd url_shortener
```

### 2. Install Dependencies:
```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Database Setup:
```bash
# Create PostgreSQL database
createdb url_shortener_db

# Navigate to backend directory
cd backend

# Run migrations
npm run migrate

# (Optional) Run seeders
npm run seed
```

### 4. Environment Configuration:

Create `backend/config/config.json`:
```json
{
  "development": {
    "username": "your_db_user",
    "password": "your_db_password",
    "database": "url_shortener_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  }
}
```

## 🚀 Running the Application

### Development Mode:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on: `http://localhost:3000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on: `http://localhost:5174`

### Production Mode:

**Backend:**
```bash
cd backend
npm run build
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview
```

## 📚 API Documentation

### Base URL: `http://localhost:3000/api`

### Endpoints:

#### Shorten URL
```http
POST /shorten
Content-Type: application/json

{
  "originalUrl": "https://example.com/very/long/url",
  "customCode": "optional-custom-code"
}
```

#### Get All URLs
```http
GET /urls
```

#### Update URL
```http
PUT /urls/:id
Content-Type: application/json

{
  "isActive": true
}
```

#### Delete URL
```http
DELETE /urls/:id
```

#### Get URL Statistics
```http
GET /stats/:shortCode
```

#### Redirect (Short URL Access)
```http
GET /:shortCode
```

## 🗄️ Database Schema

### Tables:

**users**
- id (Primary Key)
- username (Unique)
- email (Unique)
- createdAt, updatedAt

**urls**
- id (Primary Key)
- originalUrl (Text)
- shortCode (Unique, 6 characters)
- isActive (Boolean)
- clickCount (Integer)
- userId (Foreign Key)
- createdAt, updatedAt

**visit_logs**
- id (Primary Key)
- urlId (Foreign Key)
- ipAddress (String)
- userAgent (Text)
- visitedAt (Timestamp)

## 🧪 Testing

### Backend Tests:
```bash
cd backend
npm test
```

Test Coverage:
- Unit tests for all services
- Integration tests for controllers
- Database model tests
- API endpoint tests

### Frontend Tests:
```bash
cd frontend
npm test
```

## 📁 Project Structure

```
url_shortener/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── models/          # Sequelize models
│   │   ├── routes/          # Express routes
│   │   ├── services/        # Business logic
│   │   ├── utils/           # Utility functions
│   │   └── __tests__/       # Test files
│   ├── config/              # Database configuration
│   ├── migrations/          # Database migrations
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── services/        # API services
│   │   ├── types/           # TypeScript types
│   │   └── App.tsx
│   └── package.json
└── README.md
```

## 🔧 Development Commands

### Backend:
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run test suite
- `npm run migrate` - Run database migrations
- `npm run migrate:undo` - Undo last migration

### Frontend:
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 Deployment

### Backend Deployment:
1. Set up PostgreSQL database
2. Configure environment variables
3. Run migrations: `npm run migrate`
4. Build application: `npm run build`
5. Start server: `npm start`

### Frontend Deployment:
1. Build application: `npm run build`
2. Deploy `dist/` folder to static hosting
3. Configure API base URL for production

### Environment Variables:
```bash
# Backend
NODE_ENV=production
DATABASE_URL=postgresql://user:pass@localhost:5432/db
PORT=3000

# Frontend
VITE_API_URL=https://your-api-domain.com
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📋 TODO / Future Enhancements

- [ ] User authentication and authorization
- [ ] QR code generation for short URLs
- [ ] Bulk URL shortening
- [ ] Advanced analytics dashboard
- [ ] URL expiration dates
- [ ] Rate limiting
- [ ] API key authentication
- [ ] Custom domains support

## 🐛 Troubleshooting

### Common Issues:

**Database Connection Error:**
- Verify PostgreSQL is running
- Check database credentials in config.json
- Ensure database exists

**CORS Error:**
- Check if backend is running on port 3000
- Verify frontend API base URL configuration

**Port Already in Use:**
- Change port in backend configuration
- Kill process using the port

## 📄 License

This project is licensed under the MIT License.

## 👥 Authors

Created as a full-stack development demonstration project.

---

For detailed component documentation, see the README files in the respective `frontend/` and `backend/` directories.
