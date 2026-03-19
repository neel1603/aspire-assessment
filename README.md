# Aspire Card Management App

## Live Demo

([aspire-assessment-lyart.vercel.app](https://aspire-assessment-lyart.vercel.app))

## Tech Stack

- **React 18** with **TypeScript**
- **Material UI (MUI) v5** - Component library and styling
- **React Router v6** - Client-side routing
- **Vite 5** - Build tool and dev server
- **Vercel** - Hosting and deployment

## Project Structure

```
src/
├── components/
│   ├── cards/          # DebitCard, CardCarousel, CardActions, AddCardModal, etc.
│   ├── transactions/   # TransactionItem, TransactionList, RecentTransactions
│   └── common/         # CollapsibleSection, TabSwitcher (reusable)
├── constants/          # Color tokens, route paths
├── context/            # CardContext (global state provider)
├── hooks/              # useCards, useResponsive
├── layouts/            # MainLayout, Sidebar, BottomNav
├── pages/              # CardsPage, HomePage, PaymentsPage, CreditPage, AccountPage
├── services/
│   ├── api/            # baseApi, cardApi, transactionApi (layered architecture)
│   ├── storage.ts      # localStorage abstraction
│   ├── cardGenerator.ts
│   └── mockData.ts     # Seed data (pre-populated cards and transactions)
├── theme/              # MUI theme configuration (Aspire brand colors, typography)
└── types/              # TypeScript interfaces (Card, Transaction, Navigation)
```

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone https://github.com/neel1603/aspire-assessment.git
cd aspire-assessment
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

## API Architecture

The app uses a layered mock API approach:

1. **Storage Layer** (`storage.ts`) - Generic localStorage abstraction with prefixed keys
2. **Base API** (`baseApi.ts`) - Shared helpers: response wrapping, delay simulation
3. **Domain APIs** (`cardApi.ts`, `transactionApi.ts`) - Business logic per domain
4. **Re-export** (`api/index.ts`) - Single entry point for all API imports

All API functions return `Promise<ApiResponse<T>>` to simulate async behavior, making it straightforward to swap in a real backend.

## Design Decisions

- **MUI v5** chosen for its comprehensive component library and built-in responsive utilities
- **React Context** over Redux for state management, keeping the app lightweight for its scope
- **localStorage** for data persistence across sessions without requiring a backend
- **CSS Grid** for the two-column desktop layout, gracefully collapsing to single column on mobile
- **Reusable components** like `CollapsibleSection`, `CardActionButton`, and `TabSwitcher` designed for composability
