# URL Shortener Frontend

A modern React frontend for the URL shortener application, built with TypeScript, Bootstrap, and Vite.

## 🚀 Features

- **URL Shortening**: Easy-to-use form for shortening long URLs
- **Custom Short Codes**: Option to create custom memorable short links
- **Dashboard**: View and manage all your shortened URLs
- **Real-time Statistics**: See click counts and creation dates
- **URL Management**: Activate/deactivate and delete URLs
- **Copy to Clipboard**: One-click copying of short URLs
- **Responsive Design**: Works perfectly on desktop and mobile
- **Real-time Updates**: Auto-refresh data every 30 seconds

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Bootstrap 5** - Responsive UI components
- **React Bootstrap** - Bootstrap components for React
- **TanStack Query** - Data fetching and caching
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful notifications

## 📦 Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   ```bash
   # Copy the example environment file
   cp .env.example .env
   
   # Edit the .env file with your backend URL
   # Default settings work with the backend running on port 3002
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   ```
   http://localhost:5174
   ```

## ⚙️ Environment Variables

Create a `.env` file in the frontend directory with the following variables:

```env
# Backend API Configuration
VITE_API_BASE_URL=http://localhost:3002
VITE_BACKEND_URL=http://localhost:3002

# Environment
VITE_NODE_ENV=development

# Application Settings
VITE_APP_NAME=URL Shortener
VITE_APP_VERSION=1.0.0
```

### Environment Files:
- `.env` - Development configuration
- `.env.production` - Production configuration
- `.env.example` - Template file with all required variables

**Important:** Never commit `.env` files to version control. The `.env.example` file serves as documentation.

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌐 API Integration

The frontend connects to the backend API using environment variables. The default configuration connects to `http://localhost:3002` (matching the backend's default port).

### Configuration:
- API calls are made to `${VITE_API_BASE_URL}/api`
- Short URLs redirect through `${VITE_BACKEND_URL}`
- All URLs are configurable via environment variables

### Backend Endpoints Used:
- `POST /api/urls` - Create shortened URL
- `GET /api/urls` - Get all URLs
- `PUT /api/urls/:id` - Update URL
- `DELETE /api/urls/:id` - Delete URL
- `GET /api/urls/:shortCode/stats` - Get URL statistics

## 🎨 UI Components

### Main Components:
- **UrlShortenerForm** - Main form for creating short URLs
- **Dashboard** - Overview with statistics and URL list
- **UrlCard** - Individual URL display with actions
- **Navigation** - Top navigation bar
- **Footer** - Footer with information

### Features:
- **Responsive Design** - Works on all screen sizes
- **Toast Notifications** - User feedback for all actions
- **Loading States** - Visual feedback during API calls
- **Error Handling** - Graceful error messages
- **Copy to Clipboard** - Easy sharing of short URLs

## 📱 Usage

1. **Shorten a URL:**
   - Enter your long URL in the main form
   - Optionally add a custom short code
   - Click "Shorten URL"
   - Copy the generated short URL

2. **Manage URLs:**
   - View all your URLs in the dashboard
   - See click statistics for each URL
   - Activate/deactivate URLs
   - Delete URLs when no longer needed

3. **Monitor Performance:**
   - View total URLs created
   - See active URL count
   - Track total clicks across all URLs

## 🔄 Real-time Features

- **Auto-refresh**: Dashboard updates every 30 seconds
- **Instant Updates**: Changes reflect immediately after actions
- **Live Statistics**: Click counts update in real-time

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🤝 Development

### Project Structure:
```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard
│   ├── Footer.tsx      # Footer component
│   ├── Navigation.tsx  # Navigation bar
│   ├── UrlCard.tsx     # URL card component
│   └── UrlShortenerForm.tsx # Main form
├── services/           # API services
│   └── api.ts         # API client and functions
├── types/             # TypeScript types
│   └── index.ts       # Type definitions
├── App.tsx            # Main App component
└── main.tsx          # Entry point
```

### Adding New Features:
1. Create components in `src/components/`
2. Add types in `src/types/index.ts`
3. Add API functions in `src/services/api.ts`
4. Use TanStack Query for data management

## 🚀 Production Build

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## 📄 License

This project is part of the URL Shortener application.
