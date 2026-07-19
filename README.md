# TravelTrucks — Camper Rental Platform

A modern, production-ready React application for renting campers and motorhomes. Built with Vite, React, TypeScript, Redux Toolkit, and React Router, this frontend application provides an intuitive interface for browsing, filtering, and booking camper rentals with a persistent favorites system.

## 🚀 Project Overview

TravelTrucks is a camper rental platform frontend that connects users with their perfect camping experience. The application features a responsive design with URL-driven filtering, detailed camper information, and a favorites system that persists to localStorage and syncs across browser tabs. Built with Vite + React + TypeScript, Redux Toolkit for state management, React Router v7 for navigation, Axios (with zod-validated responses) for API communication, and CSS Modules for styling. The backend API is powered by MockAPI at https://66b1f8e71ca8ad33d4f5f63e.mockapi.io/campers.

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **State Management**: Redux Toolkit, React Redux
- **Routing**: React Router v7
- **HTTP Client**: Axios
- **Validation**: Zod
- **Styling**: CSS Modules with CSS Variables
- **Code Quality**: ESLint, Prettier, Commitlint, Husky
- **Testing**: Vitest
- **Deployment**: Vercel, Netlify ready

## 📁 Project Structure

```
src/
├── app/                    # App configuration
│   ├── store.ts           # Redux store setup
│   └── routes.tsx         # Route definitions
├── shared/                # Shared utilities and components
│   ├── api/               # Axios client and API -> domain parsing
│   ├── components/        # Reusable UI components
│   │   ├── Button/        # Button component
│   │   ├── Input/          # Input component
│   │   ├── Loader/         # Loading spinner
│   │   ├── LoadMore/       # Load more button
│   │   ├── Rating/         # Star rating component
│   │   └── Toast/          # Toast notifications
│   ├── hooks/              # Custom hooks (typed dispatch/selector)
│   ├── lib/                # Utility functions
│   ├── styles/             # Global styles and design tokens
│   └── types/              # Domain types + zod API schemas
├── features/               # Feature-based modules
│   ├── campers/            # Camper listing functionality
│   │   ├── components/     # CamperCard, CamperFilters, CamperGrid
│   │   ├── selectors.ts     # Camper selectors
│   │   ├── filtersUrl.ts    # Filters <-> URL search params helpers
│   │   ├── campers.slice.ts
│   │   └── campers.thunks.ts
│   ├── camper/              # Individual camper details
│   │   ├── components/      # BookingForm, CamperDetailsTable, etc.
│   │   ├── camper.slice.ts
│   │   └── camper.thunks.ts
│   ├── favorites/           # Favorites functionality
│   │   ├── favorites.slice.ts
│   │   └── favorites.persistence.ts  # localStorage persistence + cross-tab sync
│   └── ui/                  # Page-level UI components
│       ├── Header/          # Site header
│       └── Hero/            # Hero section
└── pages/                   # Page components
    ├── HomePage.tsx         # Landing page
    ├── CatalogPage.tsx      # Camper catalog
    └── CamperPage.tsx       # Individual camper details
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js 18+
- npm (the project is locked with `package-lock.json`; yarn/pnpm should also work but aren't tested here)

### Installation

```bash
git clone <repository-url>
cd neo-test-proj1
npm install
npm run dev
```

The application will be available at `http://localhost:5173`.

By default the app talks to the public MockAPI instance baked into `src/shared/api/axios.ts`. To point it at a different backend, set `VITE_API_BASE_URL` in a local `.env` file (not committed) — no `.env.example` is provided since the default already works out of the box:

```env
VITE_API_BASE_URL=https://66b1f8e71ca8ad33d4f5f63e.mockapi.io
```

### Available Scripts

- `npm run dev` — Start development server
- `npm run build` — Type-check (`tsc -b`) and build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint (also enforces Prettier formatting)
- `npm run lint:fix` — Fix auto-fixable ESLint/Prettier issues
- `npm run format` — Format code with Prettier
- `npm run format:check` — Check code formatting without writing
- `npm run test` — Run tests with Vitest
- `npm run test:ui` — Run tests with the Vitest UI

## ✨ Features

### Core Functionality

- **Home Page**: Hero section with a call-to-action into the catalog
- **Catalog Page**: Filtering by location, vehicle type, and equipment, with pagination ("Load more")
- **Camper Detail Page**: Image gallery, feature list, specifications table, customer reviews, and a booking form with client-side validation
- **URL-based Filters**: Filters are reflected in the URL query string (`location`, `type`, `features`), so results are shareable/bookmarkable
- **Loading & Error States**: Loading indicators and error messages for catalog and camper-detail requests

### Favorites System

- **Toggle Button**: Heart icon button on camper cards
- **Persistent Storage**: Favorites are stored in localStorage under the key `tt:favorites:v1`
- **Cross-tab Sync**: Changes sync across browser tabs via the `storage` event
- **Hydration**: Favorites are loaded from localStorage when the store is created
- **Accessibility**: `aria-pressed` on the favorite toggle button

#### Favorites Implementation Details

```typescript
// Redux state structure
interface FavoritesState {
  ids: string[]; // Array of camper IDs
  hydrated: boolean; // Whether data is loaded from localStorage
  version: 1; // Version for future migrations
}

// Storage key for localStorage
const STORAGE_KEY = 'tt:favorites:v1';
```

Persistence, hydration, and cross-tab sync are implemented with an RTK `createListenerMiddleware` in `src/features/favorites/favorites.persistence.ts` rather than inline in the store.

## 🎨 Design System

### Design Tokens

```css
/* Colors */
--tt-text: #101828; /* Primary text */
--tt-muted: #475467; /* Secondary text */
--tt-accent: #e44848; /* Primary accent */
--tt-accent-hover: #d84343; /* Accent hover state */
--tt-star: #ffc531; /* Rating stars */

/* Spacing */
--tt-gap-200: 12px;
--tt-gap-300: 16px;
--tt-gap-400: 24px;
--tt-gap-500: 32px;

/* Border Radius */
--tt-radius-sm: 10px;
--tt-radius-md: 12px;
--tt-radius-lg: 20px;
--tt-radius-pill: 200px;

/* Typography */
--tt-fs-h2: 24px;
--tt-lh-h2: 32px;
--tt-fs-body: 16px;
--tt-lh-body: 24px;
```

### Shared Components

- **Button**: Primary, secondary, ghost, and outline variants with a loading state
- **Input**: Form input with label/error/helper text
- **Rating**: Star rating display
- **Loader**: Spinning/dots/pulse loading indicator
- **LoadMore**: Pagination trigger button
- **Toast**: Success/error/warning/info notification

## 🔄 State Management

### Redux Store Structure

```typescript
{
  campers: {
    list: Camper[],
    pagination: {
      page: number,
      limit: number,
      hasMore: boolean,
      status: 'idle' | 'loading' | 'succeeded' | 'failed',
      error?: string,
    },
  },
  camper: {
    current: Camper | null,
    reviews: Review[],
    status: 'idle' | 'loading' | 'succeeded' | 'failed',
    error?: string,
  },
  favorites: {
    ids: string[],
    hydrated: boolean,
    version: 1,
  },
}
```

Catalog filters (location, vehicle type, equipment) are **not** kept in Redux — they live in the URL query string and are read/written directly by `CatalogPage`/`CamperFilters` (see `features/campers/filtersUrl.ts`), then passed straight through to the `fetchCampers`/`fetchMoreCampers` thunks as request parameters. Filtering happens server-side via MockAPI query params, not client-side in a selector.

### Key Behaviors

- **Filtering**: Location, vehicle type, and equipment filters are serialized to/from the URL and sent to the API as query params
- **Pagination**: "Load more" fetches the next page and appends to the existing list
- **Favorites**: Persisted to localStorage with cross-tab sync (see above)
- **API validation**: `src/shared/api/parseCamper.ts` validates raw API responses against a zod schema (`CamperApiSchema`) and falls back to defensive manual parsing for the legacy stringified `gallery`/`reviews` entries this MockAPI dataset can return

## 🧪 Development Guidelines

### Code Standards

- **Component-based Architecture**: Modular, reusable components
- **TypeScript Strict Mode**: Full type safety with strict configuration
- **CSS Modules**: Scoped styling with design tokens
- **Redux Toolkit**: Slices, thunks, and listener middleware

### Development Workflow

1. **Branch Naming**: Use `feature/*`, `fix/*`, `docs/*` prefixes
2. **Code Quality**: Run `npm run lint` and `npm run format:check` before committing (commit messages are linted via commitlint/husky, following [Conventional Commits](https://www.conventionalcommits.org/))
3. **Testing**: `npm run test` runs the Vitest suite; add tests for new features and bug fixes
4. **Pull Requests**: Include screenshots for UI changes and ensure all checks pass

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. The `vercel.json` configuration is already set up:
   ```json
   {
     "rewrites": [
       {
         "source": "/(.*)",
         "destination": "/index.html"
       }
     ],
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "framework": "vite"
   }
   ```
3. Deploy automatically on push to main branch

### Netlify

1. Connect your repository to Netlify
2. The `netlify.toml` configuration is already set up:

   ```toml
   [build]
     command = "npm run build"
     publish = "dist"

   [[redirects]]
     from = "/*"
     to = "/index.html"
     status = 200
   ```

3. Deploy automatically on push to main branch

### Manual Deployment

```bash
npm run build
# The 'dist' folder contains the production build — upload it to your host
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
