# INSTAGRAM_SETUP

Add wOOw production documentation.

- Uses PostgreSQL through Prisma with workspace-scoped data isolation.
- Uses Redis/BullMQ workers for outbound messaging, campaigns, webhooks, automation, analytics, media, AI, retry, and cleanup jobs.
- Uses official Meta Graph API only; no password collection, scraping, private APIs, browser automation, or fake provider success.
- Requires environment variables from \.env.example before production use.
- Meta/WhatsApp/Instagram features remain configuration-gated until the Meta app, permissions, App Review/Advanced Access, HTTPS domain, webhook callback, Embedded Signup configuration, and Professional account requirements are satisfied.
