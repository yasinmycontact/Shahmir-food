# Shahmir Food (শাহমির ফুড)

Premium Organic & Natural Food E-commerce Platform for **Bangladesh** (BDT `৳`, `Asia/Dhaka`, Bengali & English).

![Shahmir Food Logo](apps/web/public/images/shahmir-food-logo.svg)

## Key Features
- **Bilingual Storefront (`বাংলা` / `English`)** with instant language toggle.
- **Full-Screen Auto-Sliding Hero Carousel** with smooth Ken Burns motion.
- **Product Showcase & Detail Pages (`/product/[id]`)** with clean, logo-free natural food photography, size selectors (`500g`, `1kg`, `2kg`, `5kg`), image lightbox zoom, ingredients, nutrition, origin, and shelf life.
- **Slide-out Cart Drawer & Quick Cash-on-Delivery Checkout** wired to `/api/v1/orders`.
- **Customer Account Portal (`/account`)** with Login/Register, order history, profile, addresses, and notifications.
- **Guest Order Tracking (`/track`)** using Order ID + mobile number.
- **Secure Admin Panel (`/admin`)** backed by NestJS Auth (Argon2id + HttpOnly cookies + TOTP 2FA + RBAC Guard).
- **Compliance & Legal Pages**: Terms (`/terms`), Privacy (`/privacy`), BSTI publishing guard, and Digital Commerce Guidelines 2021 alignment.
- **Payment & Courier Adapters**: SSLCommerz verification adapter + Steadfast Courier adapter (with manual fallback).

## Project Structure (Modular Monorepo)
```
apps/
  web/        Next.js 15 storefront, customer account, admin panel
  api/        NestJS REST API (/api/v1, Swagger, Prisma, Zod, RBAC)
  worker/     BullMQ background worker
packages/
  shared-types/
  validation/ Shared Zod schemas (web + api)
  config/
  ui/
docs/         Architecture, database, roadmap, progress, open questions
infrastructure/docker/  PostgreSQL 16, Redis 7, MinIO
```

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Environment variables**
   Copy `.env.example` to `.env` and fill in your `DATABASE_URL`, secrets, SSLCommerz, and Steadfast Courier keys.
3. **Database (PostgreSQL + Prisma)**
   ```bash
   npm --workspace=@organik/api run prisma:generate
   npm --workspace=@organik/api run prisma:migrate
   npm --workspace=@organik/api run prisma:seed
   ```
4. **Run locally**
   ```bash
   npm --workspace=@organik/web run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Verification
```bash
npm run typecheck
npm test
```

## License
Private — All rights reserved © 2026 Shahmir Food.
