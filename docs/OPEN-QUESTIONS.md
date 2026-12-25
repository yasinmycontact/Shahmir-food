# Open Questions & Owner Decisions

Items below use configurable placeholders until confirmed by the owner.

| ID | Area | Question | Default Placeholder | Release |
|---|---|---|---|---|
| OQ-01 | Packaging | Allow category-level weight exceptions (e.g., 100g/250g for spices, 500ml for oils) or keep strict 500g+ everywhere? | Strict `500, 1000, 2000, 5000` g default; category-level override column supported in DB | [R1] |
| OQ-02 | Tax / VAT | Are product prices VAT-inclusive or VAT-exclusive at launch? | Configurable in `settings` (default: VAT-inclusive, 0% until BIN/VAT active) | [R1] |
| OQ-03 | Brand & Legal | Brand name, logo, domain, contact & WhatsApp numbers, Trade Licence, DBID, BIN/VAT, Food Reg, BSTI docs | Configurable placeholders in `settings` | [R1] |
| OQ-04 | Butter | Confirm cold-storage & cold-chain readiness before enabling Butter | Disabled by default | [R1] |
| OQ-05 | COD Control | Preferred COD confirmation method (OTP, manual call, or both) and advance delivery fee policy | Configurable in `settings` (default: OTP + rate limit) | [R1] |
| OQ-06 | Payments | SSLCommerz sandbox/live credentials | Mock/Sandbox adapter until credentials provided | [R1] |
| OQ-07 | Courier | Primary [R1] courier choice (Pathao, Steadfast, RedX, eCourier) and API credentials | Mock adapter + manual entry fallback | [R1] |
| OQ-08 | Notifications | SMS & Email provider credentials (e.g., SSL Wireless, BulkSMSBD, Resend/SMTP) | In-app notifications active; SMS/Email disabled until configured | [R1] |
| OQ-09 | Returns | Return window duration (days after `DELIVERED` before auto-`COMPLETED`) | 7 days (configurable) | [R1] |
| OQ-10 | Hosting | Production hosting provider and budget | Docker-ready modular monolith | [R1] |
