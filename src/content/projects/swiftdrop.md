---
order: 3
name: SwiftDrop
subtitle: Parcel Delivery & Courier Management Platform
context: Team project
teamSize: 10
summary: Bookings, live tracking, dispatch, proof of delivery and a partner API for a courier business.
myPart: Owned the events and integrations module, about 3,000 lines.
focus: [Distributed systems, Event-driven design, Webhook security, Testing]
cardTags: [NestJS, TypeScript, RabbitMQ, Prisma, Docker]
stack: [TypeScript, NestJS, RabbitMQ, PostgreSQL + Prisma, Next.js, Docker]
problem: When a parcel changes status, customers and partner businesses need to hear about it. Sending those messages straight from the request can lose them if a broker or partner is down, or announce a change that was rolled back.
solution: Each change writes an event in the same database transaction. A relay publishes it to RabbitMQ, and consumers send notifications and signed webhooks with retries, dead-lettering and a way for an admin to resend.
teamScope: The platform includes customer, merchant, courier, dispatch and admin portals, pricing, a partner API, reporting and audit logs.
contributions:
  - Owned the events layer, including the transactional-outbox relay and RabbitMQ retry and dead-letter queues.
  - Built consumers that send booking and delivery updates by email and SMS (SMS uses a mock provider).
  - Built HMAC-signed webhooks to partner systems, with encrypted secrets, timeouts, idempotency and per-attempt logs.
  - Added an admin screen to retry failed webhooks.
  - The module is covered by unit, integration and Playwright tests.
diagram:
  caption: From a parcel status change to a partner webhook. My module starts at the outbox relay.
  steps:
    - { label: Parcel change and outbox row, detail: Written in one database transaction }
    - { label: Outbox relay, detail: 'Locks rows with SKIP LOCKED and publishes with confirms', mine: true }
    - { label: RabbitMQ exchange, detail: Routes each event to the work queues, mine: true }
    - branches:
        - { label: Notification consumer, detail: Email and mock SMS, mine: true }
        - { label: Webhook consumer, detail: HMAC-signed requests to partners, mine: true }
    - { label: Retry queues, detail: Bounded backoff for temporary failures, mine: true }
    - { label: Dead-letter queue, detail: Holds messages whose retries ran out, mine: true }
    - { label: Admin resend, detail: An operator retries a failed webhook, mine: true }
decisions:
  - title: Transactional outbox
    detail: The event is saved with the business change, so it cannot be lost between the database commit and the publish.
  - title: At-least-once, so consumers are idempotent
    detail: Duplicates are possible by design. Consumers record what they have processed, per webhook endpoint, so one partner’s retry does not resend to the others.
  - title: Temporary and permanent failures differ
    detail: Temporary failures move through delayed retry queues. A client error from a partner is recorded as failed without retrying, and only exhausted retries are dead-lettered.
  - title: Secrets and signatures
    detail: Webhook secrets are stored with AES-256-GCM encryption. Each request is signed with a timestamp and body so the partner can verify it.
outcomes:
  - The team test report records 30 passing worker unit tests across 6 suites.
  - Integration tests cover relay ordering, duplicate events, unreachable and rejecting endpoints, dead-lettering and admin resend.
links:
  - { label: Source code, url: 'https://github.com/silham/swiftdrop' }
---
