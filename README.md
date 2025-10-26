# TripZip Frontend

A modern React application for AI-powered travel planning.

## Features

- **Modern React Stack**: Built with React 18, TypeScript, and Tailwind CSS
- **State Management**: Redux Toolkit for predictable state management
- **Routing**: React Router v6 for client-side routing
- **Real-time Updates**: WebSocket integration for live plan progress
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Authentication**: Support for email/password, Google, and Apple OAuth
- **API Integration**: Axios-based API client with interceptors
- **Testing**: Jest and React Testing Library setup
- **Code Quality**: ESLint, Prettier, and TypeScript for code quality

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Copy environment variables:
```bash
cp .env.example .env
```

3. Update environment variables in `.env` as needed.

### Development

Start the development server:
```bash
npm start
```

The app will be available at `http://localhost:3000`.

### Building

Build for production:
```bash
npm run build
```

### Testing

Run tests:
```bash
npm test
```

Run tests once:
```bash
npm test -- --watchAll=false
```

### Code Quality

Run linting:
```bash
npm run lint
```

Fix linting issues:
```bash
npm run lint:fix
```

Format code:
```bash
npm run format
```

Check formatting:
```bash
npm run format:check
```

Type checking:
```bash
npm run type-check
```

## Project Structure

```
src/
├── components/          # Reusable React components
│   └── common/         # Common components (Layout, ProtectedRoute)
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── services/           # API and WebSocket services
├── store/              # Redux store and slices
├── utils/              # Utility functions
│   ├── constants.ts    # App constants
│   ├── formatters.ts   # Formatting utilities
│   └── validators.ts   # Validation utilities
├── App.tsx             # Main App component
└── index.tsx           # App entry point
```

## Key Components

### Authentication
- JWT token-based authentication
- Social login support (Google, Apple)
- Protected routes with automatic redirects

### Travel Planning
- Simplified plan creation form
- Real-time progress tracking
- Plan management and sharing

### State Management
- `authSlice`: User authentication state
- `plansSlice`: Travel plans state
- Async actions with error handling

### API Integration
- Centralized API service with interceptors
- Automatic token refresh
- Error handling and user feedback

### Real-time Features
- WebSocket service for live updates
- Progress tracking during plan generation
- Connection management and reconnection

## Environment Variables

```bash
# API Configuration
REACT_APP_API_URL=http://localhost:8000
REACT_APP_WS_URL=ws://localhost:8000

# OAuth Configuration (for production)
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
REACT_APP_APPLE_CLIENT_ID=your_apple_client_id_here

# Stripe Configuration (for production)
REACT_APP_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here

# Environment
REACT_APP_ENV=development
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests in watch mode
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run type-check` - Run TypeScript type checking

## Design System

The app uses a custom design system built with Tailwind CSS:

### Colors
- **Primary**: Blue color palette for main actions
- **Secondary**: Gray color palette for text and backgrounds

### Components
- `btn-primary`: Primary button style
- `btn-secondary`: Secondary button style
- `input-field`: Form input style
- `card`: Card container style

### Typography
- Inter font family for clean, modern text
- Responsive text sizing
- Proper contrast ratios for accessibility

## Contributing

1. Follow the existing code style
2. Run linting and formatting before committing
3. Write tests for new features
4. Update documentation as needed

## Deployment

The app can be deployed to any static hosting service:

1. Build the app: `npm run build`
2. Deploy the `build/` directory to your hosting service

Popular options:
- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages