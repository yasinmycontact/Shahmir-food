# Roadmap & Delivery Checklist

Built in **vertical slices** (DB → API → UI → Tests).

| Phase | Scope | Release | Exit Criteria |
|---|---|---|---|
| **1. Discovery** | Repo inspection, architecture, ERD, roadmap, open questions | [R1] | Owner approves |
| **2. Foundation** | Monorepo, Docker, PostgreSQL/Redis, Prisma, CI, Auth + TOTP 2FA, RBAC, Design System, i18n | [R1] | Staff & customer login; CI passes |
| **3. Catalog** | Categories, products, variants (500g–5kg), BSTI/Organic checks, media (admin + storefront) | [R1] | Admin publishes product & it appears |
| **4. Inventory** | Batches, FEFO, movements, receiving, reservations, expiry job | [R1] | Concurrency tests pass |
| **5. Shopping** | Bengali/English search, filters, wishlist, cart, pricing engine, coupons | [R1] | Server totals & coupon limits verified |
| **6. Orders** | Checkout, BD phone/address, COD, order transitions, guest tracking, invoice | [R1] | Full COD journey E2E passes |
| **7. Payment & Delivery** | SSLCommerz sandbox, 1 courier/manual mode, refunds, returns | [R1] | Failure & webhook idempotency pass |
| **8. Accounts & Ops** | Remaining dashboards, reports, CMS, reviews, notifications | [R1] | All [R1] modules work |
| **9. Launch** | Security audit, LCP/CLS/INP check, backup restore test, deploy | [R1] | Launch checklist signed |
| **10. Growth** | Rule-based collections, flash sales, blog, direct bKash/Nagad, own riders | [R2] | Per feature |
