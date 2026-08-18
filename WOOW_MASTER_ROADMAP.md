# wOOw Master Roadmap

## Phase 1 — Database + core SaaS foundation

- Fix TypeScript/Next build baseline.
- Add real `lib` modules for env loading, JSON responses, signatures, errors, logging, Prisma client, and request IDs.
- Replace comment-only migration with generated Prisma migration SQL.
- Add seed script for plans and development admin.
- Add Docker Compose for PostgreSQL and Redis.

## Phase 2 — Authentication + RBAC + tenancy

- Implement signup, login, logout, sessions, secure cookies, password hashing, password reset, email verification, and account deletion.
- Add `requireUser`, `requireWorkspaceMember`, and permission matrix enforcement.
- Scope every data query by `workspaceId`.
- Add auth/RBAC/tenant isolation tests.

## Phase 3 — WhatsApp production

- Add Meta configuration service and WhatsApp provider adapter.
- Implement Embedded Signup route/callback.
- Store encrypted OAuth credentials.
- Sync Meta business, WABA, phone numbers, and templates.
- Implement outbound text/template/media queue jobs.
- Implement reconnect/disconnect/health.

## Phase 4 — Instagram production

- Implement Meta OAuth for Instagram Professional accounts.
- Store account metadata and permissions.
- Process messaging/comment webhooks supported by official APIs.
- Implement permitted outbound replies and account health.

## Phase 5 — Unified Inbox + CRM

- Implement conversation list/detail APIs, message composer, assignments, tags, notes, status transitions, attachments, customer profiles, timeline, search, import/export, deletion, and realtime updates.

## Phase 6 — Email platform

- Add EmailProvider interface with SMTP, Resend, SendGrid adapters.
- Implement email settings, secret storage, test email, transactional auth emails, inbound architecture, and email channel messages.

## Phase 7 — Notification engine

- Add notification preferences, in-app notifications, email notifications, policy-compliant WhatsApp notification architecture, delivery logs, and user/workspace scoping.

## Phase 8 — AI platform

- Add AIProvider interface with OpenAI/Gemini/Anthropic adapters.
- Implement AI settings, encrypted keys, model selection, usage limits, privacy/PII options, moderation, fallback, and health checks.

## Phase 9 — Knowledge base

- Add knowledge documents/chunks/embeddings schema.
- Implement ingestion for FAQ/text/PDF/DOCX/URLs/products/policies.
- Add vector-search abstraction and tenant-isolated retrieval.

## Phase 10 — AI chatbot

- Implement chatbot execution engine, safe variable rendering, human handoff, state persistence, simulator, and tests.

## Phase 11 — AI chatflow builder

- Add `/chatflows` routes and APIs.
- Implement visual builder, node library, properties panel, versioning, validation, publish/pause/rollback.
- Add AI generate/modify/explain/fix workflows requiring user approval.

## Phase 12 — Automation engine

- Add event bus, trigger matcher, action executor, waits/scheduling, retries, idempotency, versions, publication lifecycle, and worker integration.

## Phase 13 — AI automation generator

- Generate draft automations from natural language with validations and user approval.

## Phase 14 — Campaign engine

- Implement campaign CRUD, audience builder, opt-in enforcement, template selection, scheduling, throttling, queue sending, pause/resume/cancel, and analytics.

## Phase 15 — Billing + plans

- Expand database-driven plans, subscriptions, invoices, entitlements, usage limits, grace periods, upgrades/downgrades/cancellations.

## Phase 16 — Payment gateway

- Add PaymentProvider abstraction with Razorpay and Stripe adapters, checkout, subscription lifecycle, refunds, and webhook signature/idempotency.

## Phase 17 — Usage metering

- Meter messages, AI tokens/requests, contacts, automations, chatbots, campaigns, emails, storage, API calls, integrations, and add-ons.

## Phase 18 — Add-ons

- Add add-on catalog, purchases, entitlements, billing integration, and marketplace UI.

## Phase 19 — Integration marketplace

- Add generic IntegrationProvider interface and marketplace status pages for supported third-party connectors.

## Phase 20 — Webhooks + Developer API

- Implement customer-owned webhooks with HMAC signatures, retries, delivery logs, dead-lettering, event subscriptions, and API key scope enforcement.

## Phase 21 — Analytics

- Add analytics event model, aggregations, dashboards, exports, response time, agent performance, automation performance, campaign metrics, delivery/read rates, conversions.

## Phase 22 — Security/compliance

- Add rate limits, CSRF where applicable, validation, audit logs, secret masking, credential rotation, data export/deletion, retention policies, opt-out/consent handling, privacy/terms pages.

## Phase 23 — Testing

- Add unit, integration, API, database, webhook, auth, authorization, tenant isolation, automation, chatbot, AI, provider adapter, billing, payment webhook, email, and E2E tests.

## Phase 24 — Deployment

- Add Dockerfiles, deployment manifests, CI/CD, migration workflow, worker processes, health/readiness/liveness, metrics/logging, storage setup, domain/HTTPS/webhook configuration.

## Implementation principle

Do not label a feature complete until it has UI, backend, database persistence, authorization, external-provider behavior where applicable, error handling, observability, and tests.
