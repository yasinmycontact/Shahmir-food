# System Architecture

## 1. Overview
Modular monolith built for **Bangladesh** (BDT `৳`, `Asia/Dhaka` display / `UTC` storage, Bengali default + English).

```
apps/
  web/        Next.js (App Router, TypeScript, Tailwind, shadcn/ui, TanStack Query, Zustand, RHF)
              - Storefront, Customer Account (/account), Admin Dashboard (/admin)
  api/        NestJS REST API (/api/v1, Swagger, Prisma, Zod validation pipe, RBAC guards)
  worker/     BullMQ background jobs (reservation expiry, webhooks, notifications, reconciliation)
packages/
  shared-types/
  validation/ Shared Zod schemas (web + api)
  config/
  ui/
docs/
infrastructure/
```

## 2. Key Architectural Decisions
- **Same-Origin Cookie Auth:** `apps/web` proxies `/api/v1/*` to `apps/api` (Next.js rewrites) so `HttpOnly`, `Secure`, `SameSite=Lax` cookies work seamlessly without cross-origin issues.
- **Admin 2FA:** Mandatory **TOTP** (Authenticator app + backup codes) for all admin/staff roles—zero external SMS/email dependency.
- **Pricing Engine (Server-Only):**
  1. Base variant price
  2. Best single product-level offer (no stacking)
  3. Bundle price (if applicable)
  4. One coupon per order (on eligible lines)
  5. VAT (applied/extracted on discounted product subtotal per `settings`)
  6. Delivery fee & delivery discount (free-delivery threshold checked on post-coupon, pre-delivery product subtotal)
- **Inventory Single Source of Truth:** Stock lives in `product_batches`. Every change writes a row to `stock_movements` and updates `stock_balances` in the same DB transaction.
- **Performance (LCP ≤ 2.5 s):** `next/font/google` (`Hind Siliguri` / `Noto Sans Bengali`) with `bengali` + `latin` subsets and `display: swap`.
