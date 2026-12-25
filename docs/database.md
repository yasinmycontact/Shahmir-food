# Database Architecture (PostgreSQL + Prisma)

- **Keys:** UUID primary keys, `NUMERIC(12,2)` for money, `UTC` timestamps.
- **Translations:** Catalog uses `*_translations` tables (`bn`, `en`); `translations` table is for UI/CMS strings only.

## Core Domains & Key Constraints
1. **Auth & RBAC:** `users`, `roles`, `permissions`, `user_roles`, `role_permissions`, `sessions`, `otp_verifications`, `password_resets`. Last Super Admin cannot be removed.
2. **Customers:** `customer_profiles`, `addresses` (Division → District → Upazila/Thana → Area), `customer_groups`.
3. **Catalog:**
   - `categories` (self-referencing, circular parent prevented).
   - `products`, `product_translations`, `product_variants` (`net_weight_g` integer with `CHECK (net_weight_g IN (500, 1000, 2000, 5000))` by default, `shipping_weight_g`, `net_volume_ml` optional).
   - `certifications` (verified, unexpired certificate required for "Organic" badge/filter; `bsti_required` + licence/expiry blocks publishing if missing).
4. **Inventory:** `product_batches` (batch, mfg, expiry, supplier), `stock_balances`, `stock_reservations` (with `expires_at`), `stock_movements`, `suppliers`, `purchase_orders`, `purchase_order_items`.
   - Formula: `Sellable = physical - reserved - (expired + blocked + damaged)` (no double-counting).
5. **Orders & Returns:** `orders`, `order_items` (snapshot bn/en name, SKU, size, price, VAT), `order_item_batches` (FEFO), `order_status_history`, `return_requests`, `return_items`, `idempotency_keys`.
   - Separate status fields: `order_status`, `payment_status`, `return_status`, `refund_status`.
6. **Payments & Delivery:** `payments`, `transactions`, `refunds`, `payment_webhook_events`, `cod_settlements`, `shipping_zones`, `delivery_areas`, `shipping_rates`, `shipments`, `tracking_events`.
7. **Marketing, Experience & CMS:** `collections`, `coupons`, `coupon_redemptions`, `reviews`, `notifications`, `pages`, `banners`, `settings`, `audit_logs`.
