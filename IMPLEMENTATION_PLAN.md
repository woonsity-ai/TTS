# Add wOOw Production SaaS Implementation Plan

## Current State
- `woow-whatsapp-business/` is a dependency-free browser demo with static `index.html`, `src/main.js`, `src/styles.css`, localStorage state, hardcoded demo contacts, and no backend.
- There are no production routes, database migrations, authentication, provider adapters, webhooks, workers, tests, or deployment files.
- The repository root is primarily the existing TTS Python project; Add wOOw is isolated in its own subdirectory.

## Target State
- Convert Add wOOw into an isolated full-stack TypeScript SaaS app using Next.js, Prisma, PostgreSQL, Redis-backed jobs, typed services, provider adapters, and secure API/webhook endpoints.
- Keep the current browser demo only as legacy reference until replaced by authenticated production pages.
- Never show fake integration success. Meta/WhatsApp/Instagram connection screens must report exact missing configuration or provider requirements.

## Files To Keep
- `woow-whatsapp-business/README.md` as the product documentation entry point, rewritten for production.
- `woow-whatsapp-business/package.json` and lock file, rewritten for production dependencies and scripts.

## Files To Refactor
- `woow-whatsapp-business/src/` into modular `app/`, `lib/`, `server/`, `workers/`, and `tests/` structure.
- Existing static UI concepts (inbox, CRM, automation, analytics) into server-backed pages and services.

## Files To Delete
- Browser-only production data storage in `src/main.js`.
- Hardcoded production-facing contacts, messages, automations, and fabricated dashboard numbers.

## Files To Create
- Next.js app routes for all required product pages and API endpoints.
- Prisma schema and migrations for multi-tenant SaaS entities.
- Provider adapters for Meta Graph, WhatsApp Cloud API, and Instagram Professional messaging.
- Webhook verification/signature/idempotency processing.
- Queue abstraction and worker entrypoints.
- Auth/session/RBAC, rate limits, audit logs, API key hashing, encryption utilities.
- Documentation: architecture, setup, security, Meta, WhatsApp, Instagram, webhooks, deployment, troubleshooting, API.
- Unit/API/domain tests.

## Database Changes
- Add PostgreSQL schema through Prisma with workspace-scoped entities and indexes for `workspaceId`, `customerId`, `conversationId`, `channelId`, `createdAt`, message status, webhook event ID, automation status.
- Store encrypted OAuth credentials and never store raw API keys after initial creation.

## API Changes
- Add typed internal APIs under `/api/auth`, `/api/workspaces`, `/api/customers`, `/api/conversations`, `/api/messages`, `/api/whatsapp`, `/api/instagram`, `/api/automations`, `/api/chatbots`, `/api/campaigns`, `/api/templates`, `/api/analytics`, `/api/webhooks`, `/api/integrations`, `/api/health`, `/api/ready`.

## Meta Changes
- Centralize Graph API version in configuration. Current official Meta docs report Graph API latest version `v26.0` as of August 18, 2026.
- Use Meta OAuth/Embedded Signup for WhatsApp onboarding and official Instagram APIs for Professional accounts only.
- Require `META_APP_ID`, `META_APP_SECRET`, `META_CONFIG_ID`, `META_WEBHOOK_VERIFY_TOKEN`, and `META_WEBHOOK_APP_SECRET`.

## Test Plan
- Unit tests: RBAC, state machines, variable rendering, provider retry classification, signature validation.
- API tests: auth, workspace isolation, webhook verification and ingestion.
- Database tests: Prisma schema validation and workspace-scoped repository methods.
- E2E tests: signup, workspace creation, onboarding status, inbox and chatbot simulator.

## Deployment Plan
- Deploy app/API with HTTPS production domain.
- Provision PostgreSQL, Redis, worker processes, object storage, email, AI provider, and payment provider credentials.
- Configure Meta app callback URLs, webhook callback URL, permissions, App Review/Advanced Access, Embedded Signup configuration, Instagram webhook subscriptions, and production domain.
