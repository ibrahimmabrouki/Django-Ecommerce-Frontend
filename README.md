# ng-ecommerce

An Angular 21 ecommerce storefront built with standalone components, Angular Material, NgRx signals, Tailwind CSS 4, and a service-driven data layer.

## Overview

This app provides a shopping flow with product browsing, category filtering, product details, wishlist management, cart management, checkout, order confirmation, and account pages.

The application state is handled through a global signal store in `src/app/ecommerce.store.ts`, with backend access wrapped in services under `src/app/client-services/`.

## Features

- Product grid with category filtering
- Product detail pages
- Wishlist and cart management
- Checkout flow and order success screen
- Account page and profile-related dialogs
- Auth dialogs for sign in and sign up
- Persistent wishlist/cart state via storage sync

## Tech Stack

- Angular 21
- Angular Router
- Angular Material
- NgRx Signals
- @angular-architects/ngrx-toolkit
- Tailwind CSS 4
- Axios
- Immer
- Leaflet

## Project Structure

- `src/app/pages/` contains the routed screens
- `src/app/components/` contains reusable UI components and dialogs
- `src/app/layout/` contains the global header and layout pieces
- `src/app/client-services/` contains API-facing service wrappers
- `src/app/models/` contains app data types
- `src/app/stores/` contains supporting stores
- `src/app/ecommerce.store.ts` contains the main shared application store

## Getting Started

### Prerequisites

- Node.js 20+ recommended
- npm 10+

### Install dependencies

```bash
npm install
```

### Start the dev server

```bash
npm start
```

Open `http://localhost:4200/` in your browser.

### Build for production

```bash
npm run build
```

### Run tests

```bash
npm test
```

## Routing

The app redirects `/` to `products/all` and exposes these main routes:

- `products/:category`
- `product/:productId`
- `wishlist`
- `cart`
- `checkout`
- `checkout-success`
- `order-success`
- `account`

## Notes

- The app uses a global store to coordinate products, cart, wishlist, auth, and checkout state.
- Product and category data are loaded from backend services when the store initializes.
- Shared dialogs handle sign-in, sign-up, profile image setup, and preference updates.
