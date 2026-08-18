# Add wOOw

Add wOOw is a production-oriented multi-tenant SaaS foundation for business communication, CRM, chatbot flows, WhatsApp Business Cloud API, and Instagram Professional automation.

This codebase intentionally does **not** fake Meta connections or fabricate dashboard data. Provider features are configuration-gated until real Meta credentials, permissions, app review, webhooks, and business assets are available.

## Stack
- Next.js + React + TypeScript
- PostgreSQL + Prisma
- Redis + BullMQ workers
- Official Meta Graph API provider adapters
- Server-side RBAC, webhook signature verification, idempotency keys, audit-ready schema

## Local setup
```bash
cp .env.example .env
npm install
npm run db:generate
npm run db:validate
npm run dev
```

## Production checklist
1. Provision PostgreSQL and Redis.
2. Set every required environment variable in `.env.example`.
3. Configure Meta app ID/secret, Graph API version, Embedded Signup config ID, webhook verify token, and app secret proof/signature validation.
4. Configure HTTPS callback URLs for WhatsApp and Instagram webhooks.
5. Run migrations with `npm run db:migrate`.
6. Start web and worker processes.
7. Run `npm run typecheck`, `npm run lint`, and `npm test` in CI.

See `docs/` and root `IMPLEMENTATION_PLAN.md` for architecture and rollout details.
