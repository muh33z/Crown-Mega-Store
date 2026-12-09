# Crown Mega Store

A full-stack e-commerce platform built with **Next.js (App Router)**, **FastAPI**, and **Supabase**. It features a storefront with personalized product recommendations, Google OAuth authentication, a persistent shopping cart, order checkout and tracking, multi-provider email notifications, Cloudinary image management, and a role-protected admin dashboard.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [API Overview](#api-overview)
- [Frontend Routes](#frontend-routes)

---

## Features

### Storefront & Customer Experience
- **Product Discovery & Search**: Browse products by category, sort using multiple strategies (`balanced`, `popularity`, `price_low`, `price_high`, `newest`, `rating`), and search via the `/search` page or the `Ctrl/Cmd + K` quick-search modal.
- **Product Detail & Multi-Image Gallery**: Supports multiple ordered product images with primary image selection, stock indicators, shareable links, and similar product recommendations.
- **Hybrid Recommendation Engine**:
  - **Personalized (`For You`)**: Combines content-based category preferences, collaborative filtering (Jaccard similarity on purchase history), and recent trending activity.
  - **Similar, Trending & Popular**: Surfaces related items, 7-day trending products, and top-ordered/top-rated items.
  - **Activity Tracking**: Tracks `view`, `add_to_cart`, and purchase events.
- **Google OAuth Authentication**: Sign in with Google (`@react-oauth/google`), verified server-side and exchanged for JWT bearer tokens.
- **Shopping Cart**: Database-backed cart for authenticated users (`cart_items` / `cart_details` view) with stock validation and local-to-server cart sync support.
- **Checkout & Order Tracking**:
  - Checkout supporting delivery or pickup preferences, Nigerian phone number validation, order notes, and payment preference (`bank_transfer`, etc.).
  - Generates unique order IDs (e.g., `ORDXXXXXXXX`) and records full order status history (`pending`, `confirmed`, `payment_received`, `processing`, `shipped`, `delivered`, `cancelled`).
  - Dedicated order confirmation (`/order/[id]`) and public order tracking (`/track/[id]`) pages.
- **Automated Email Notifications**: Sends HTML order confirmation and status update emails to customers and the store owner via **Resend**, **SendGrid**, or **SMTP** with automatic fallback.

### Admin Dashboard
- **Analytics Overview (`/admin/dashboard`)**: Displays total orders, confirmed revenue (NGN), pending/confirmed/completed counts, 7-day recent orders, average order value, and status breakdowns.
- **Product & Media Management (`/admin/products`)**: Create, edit, and delete products with featured/new flags, stock levels, and multi-image uploads powered by **Cloudinary**.
- **Order & Payment Management (`/admin/orders`)**: Paginated order list with status filtering, status history updates, and payment recording.

---

## Tech Stack

### Frontend (`Crown-Mega-Store`)
- **Framework**: Next.js 15.5.9 (App Router, Turbopack), React 19.1.0
- **State Management**: Zustand 5
- **Styling & UI**: CSS Modules, Framer Motion, React Icons, React Hot Toast
- **Authentication**: `@react-oauth/google`, `jwt-decode`
- **Media & Analytics**: Cloudinary (`@cloudinary/react`, `@cloudinary/url-gen`), Vercel Analytics, Google Analytics (`gtag.js`)

### Backend (`Crown-Mega-Store-Backend`)
- **Framework**: FastAPI 0.118.2, Uvicorn, Pydantic v2 / Pydantic Settings
- **Database**: Supabase (PostgreSQL)
- **Auth & Security**: `google-auth`, `python-jose` (HS256 JWT), `passlib` / `bcrypt`
- **Email Providers**: `resend`, `sendgrid`, `aiosmtplib` (with HTML + plain-text formatting)

---

## Project Structure

```text
Crown Mega Store/
├── Crown-Mega-Store/                  # Next.js Frontend
│   ├── public/                        # Static assets (hero banners, logo, placeholders)
│   └── src/
│       ├── app/                       # App Router pages
│       │   ├── account/               # Customer dashboard & order history
│       │   ├── admin/                 # Admin dashboard, products & orders management
│       │   ├── auth/                  # Sign-in & OAuth callback pages
│       │   ├── cart/                  # Shopping cart page
│       │   ├── checkout/              # Checkout flow
│       │   ├── contact/               # Phone, WhatsApp & email contact page
│       │   ├── order/[id]/            # Order confirmation page
│       │   ├── products/              # Product listing & [id] detail pages
│       │   ├── search/                # Search results page
│       │   └── track/[id]/            # Order tracking page
│       ├── components/                # Shared UI, Navbar, Galleries, Uploaders & Route Guards
│       ├── lib/                       # API client (api.js), Cloudinary helper, fonts & debug utils
│       ├── store/                     # Zustand stores (authStore.js, cartStore.js)
│       └── styles/                    # Component CSS modules
│
└── Crown-Mega-Store-Backend/          # FastAPI Backend
    ├── app/
    │   ├── api/
    │   │   ├── deps.py                # Auth & admin role dependencies
    │   │   └── routes/                # auth, products, orders, cart, recommendations, admin, email_test
    │   ├── core/                      # config.py, database.py (Supabase), security.py (JWT)
    │   ├── schemas/                   # Pydantic request/response schemas
    │   ├── services/                  # auth, product, order, email, recommendation services
    │   ├── utils/                     # Email templates, helpers, order ID generator
    │   └── main.py                    # FastAPI app, CORS & router registration
    ├── sql/                           # Database SQL scripts (e.g., product_images table + RLS)
    ├── requirements.txt
    └── run.py                         # Uvicorn dev entry point
```

---

## Getting Started

### Prerequisites
- **Node.js** (18+ recommended) and **npm**
- **Python** (3.10+ recommended) and **pip**
- A **Supabase** project (with tables for `users`, `products`, `product_images`, `cart_items`, `orders`, `order_items`, `order_status_history`, `user_activities`, and the `cart_details` view)
- A **Google Cloud OAuth 2.0 Client ID**
- A **Cloudinary** account with an unsigned upload preset named `crown_mega_store`
- An email provider account (**Resend**, **SendGrid**, or **SMTP**)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd Crown-Mega-Store-Backend
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # macOS/Linux
   source venv/bin/activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file (see [Environment Variables](#environment-variables)) based on `.env.example`.

5. Run the development server:
   ```bash
   python run.py
   ```
   The API will be available at `http://localhost:8000` with interactive Swagger documentation at `http://localhost:8000/docs`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Crown-Mega-Store
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env.local` file with the frontend environment variables listed below.

4. Run the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your browser.

---

## Environment Variables

### Backend (`Crown-Mega-Store-Backend/.env`)

```env
# Application
APP_NAME=Crown Mega Store
ENVIRONMENT=development
FRONTEND_URL=http://localhost:3000
BACKEND_URL=http://localhost:8000

# Supabase
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_KEY=your-supabase-anon-key
SUPABASE_SERVICE_KEY=your-supabase-service-key

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your-google-client-secret

# JWT
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

# Email (provider: "resend", "sendgrid", or "smtp")
EMAIL_PROVIDER=resend
FROM_EMAIL=crownmegastore@gmail.com
RESEND_API_KEY=your-resend-api-key
RESEND_FROM_EMAIL=noreply@crownmegastore.shop
SENDGRID_API_KEY=your-sendgrid-api-key
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=orders@crownmegastore.com
SMTP_PASSWORD=your-app-password
BUSINESS_EMAIL=orders@crownmegastore.com

# Business Info
BUSINESS_WHATSAPP=+2348012345678
BUSINESS_PHONE=+2341234567
```

### Frontend (`Crown-Mega-Store/.env.local`)

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
NEXT_PUBLIC_CLOUDINARY_API_KEY=your-cloudinary-api-key
```

---

## API Overview

| Prefix | Purpose |
| :--- | :--- |
| `/api/auth` | Google OAuth login (`/google`), current user profile (`/me`), token verification (`/verify`), logout (`/logout`) |
| `/api/products` | Product listing, filtering, sorting, search (`/search`), categories (`/categories`), admin CRUD & multi-image management (`/{product_id}/images`) |
| `/api/cart` | Authenticated cart retrieval, item add/update/remove/clear, cart count (`/count`), and local-to-DB sync (`/sync`) |
| `/api/orders` | Guest/user checkout (`/checkout`), order lookup (`/{order_id}`), user order history (`/user/my-orders`), admin status updates, payment recording, and dashboard stats (`/stats/dashboard`) |
| `/api/recommendations` | Personalized (`/for-you`), similar (`/similar/{product_id}`), trending (`/trending`), popular (`/popular`), and activity tracking (`/track`) |
| `/api/debug` | Email service diagnostics (`/test-email`) |
| `/api/health` | Service health check |

---

## Frontend Routes

| Route | Description |
| :--- | :--- |
| `/` | Storefront home (Hero, Featured Products, New Arrivals) |
| `/products` & `/products/[id]` | Filterable catalog and product detail view with image gallery |
| `/search` | Full-page product search |
| `/cart` & `/checkout` | Cart management and order checkout |
| `/order/[id]` & `/track/[id]` | Order confirmation and real-time status tracking |
| `/account/dashboard` & `/account/orders` | Customer account and order history (protected) |
| `/admin/dashboard`, `/admin/products`, `/admin/orders` | Store analytics, catalog CRUD, and order fulfillment (admin-only) |
| `/auth/signin` | Google OAuth sign-in page |
| `/contact` | Direct Phone, WhatsApp, and Email support |
