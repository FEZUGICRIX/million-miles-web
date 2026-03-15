# Car Catalog Frontend

A modern car catalog application built with Next.js and Feature-Sliced Design architecture. Browse, filter, and view detailed information about cars with an intuitive and responsive interface.

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS 4](https://tailwindcss.com/)
- **State Management:** [TanStack Query (React Query)](https://tanstack.com/query)
- **Form Handling:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **HTTP Client:** [Axios](https://axios-http.com/)
- **Package Manager:** [pnpm](https://pnpm.io/)

## 🏗️ Architecture

This project follows **Feature-Sliced Design (FSD)** methodology for scalable and maintainable code organization:

```
src/
├── app/              # Next.js App Router pages and layouts
├── widgets/          # Complex UI compositions (CarCatalog, CarInfo, Header)
├── features/         # User interactions (CarFilters, CarGallery, Auth)
├── entities/         # Business entities (Car, Session)
├── shared/           # Reusable code (UI components, API, utilities)
└── middleware.ts     # Authentication middleware
```

## ✨ Features

### Car Catalog

- **Grid Layout:** Responsive grid (1/2/3/4 columns based on screen size)
- **Filtering:** Price range and sorting options
- **Pagination:** Navigate through car listings
- **URL State:** Filters and pagination synced with URL parameters
- **Loading States:** Skeleton loaders for better UX

### Car Details

- **Image Gallery:** Main image with thumbnail navigation
- **Technical Specs:** Dynamic table from JSON data
- **Responsive Design:** Mobile-first approach
- **Optimized Images:** Next.js Image component with priority loading

### Authentication

- **JWT-based:** Secure token authentication
- **Protected Routes:** Middleware-based route protection
- **Session Management:** Persistent login state

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- pnpm 8+

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API URL
```

### Environment Variables

```env
NEXT_PUBLIC_API_URL=http://localhost:4200/api
```

### Development

```bash
# Run development server
pnpm dev
```

Open [http://localhost:4200](http://localhost:4200) in your browser.

### Build

```bash
# Create production build
pnpm build

# Start production server
pnpm start
```

### Linting

```bash
# Run ESLint
pnpm lint
```

## 📁 Project Structure

### Key Directories

- **`src/app/`** - Next.js pages and routing
  - `page.tsx` - Home page with car catalog
  - `cars/[id]/page.tsx` - Car details page
  - `login/page.tsx` - Authentication page

- **`src/widgets/`** - Complex UI compositions
  - `car-catalog/` - Main catalog widget with filters and grid
  - `car-info/` - Car details page composition
  - `header/` - Application header

- **`src/features/`** - User interactions
  - `car-filters/` - Filtering and sorting logic
  - `car-gallery/` - Image gallery component
  - `auth/` - Login/logout features

- **`src/entities/`** - Business entities
  - `car/` - Car entity (types, API, hooks, UI)
  - `session/` - User session management

- **`src/shared/`** - Shared resources
  - `ui/` - Reusable UI components (shadcn/ui)
  - `api/` - API client configuration
  - `lib/` - Utility functions

## 🔐 Authentication Flow

1. User logs in via `/login` page
2. JWT tokens stored in cookies (access + refresh)
3. Middleware validates tokens on protected routes
4. Automatic token refresh on expiration
5. Redirect to login if unauthorized

## 📱 Responsive Design

- **Mobile:** Single column layout, stacked filters
- **Tablet:** 2-column grid, sidebar filters
- **Desktop:** 3-4 column grid, sticky sidebar

## 🚦 API Integration

The app connects to a backend API with the following endpoints:

- `GET /cars` - List cars with filters and pagination
- `GET /cars/:id` - Get car details
- `POST /auth/login` - User authentication
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - User logout

## 📝 Code Style

- **TypeScript:** Strict mode enabled
- **ESLint:** Next.js recommended config
- **Formatting:** Consistent code style
- **Naming:** PascalCase for components, camelCase for functions

## 🤝 Contributing

This is a test task project. For production use, consider:

- Adding unit tests (Jest, React Testing Library)
- E2E tests (Playwright, Cypress)
- Error boundary components
- Analytics integration
- Performance monitoring
