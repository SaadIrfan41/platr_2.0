# Goal Description

Create a multi-tenant SaaS restaurant management application ("Shinwari Pizza Hub") that is production-ready, highly scalable, and built using a modern tech stack. The platform will enable restaurant owners to manage multiple branches, orders, kitchen workflows, deliveries, and customer experiences efficiently.

## Background Context
Based on the provided ChatGPT conversation and subsequent clarifications, the system is designed as a **Modular Monolith** using Next.js 15. It incorporates robust solutions for multi-tenancy (domain-based routing), real-time updates (Supabase + Redis), and offline resilience (PWA).

## Resolved Considerations & Architecture Decisions
Based on our discussion, here is how we will handle the key features:

1. **Payments:** Phase 1 will support Cash on Delivery (COD) only. The database schema will be designed to accommodate 3rd-party payment gateways in a later phase.
2. **Point of Sale (POS):** The Manager and Staff dashboards will double as the POS system, allowing them to punch in walk-in/dine-in orders directly from the web interface without needing separate POS software.
3. **Driver Tracking:** Phase 1 will use the responsive web interface for drivers. Phase 2 will introduce a React Native app to ensure reliable background GPS tracking when the phone screen is locked.
4. **Offline Resiliency:** We will implement PWA (Progressive Web App) technologies with Service Workers to ensure the Kitchen, Manager, Driver, and Order Tracking interfaces remain functional and queue actions during spotty internet connections.
5. **Menu Modifiers & Notes:** The database will support variants (e.g., sizes) and a free-text way for customers to add special notes (e.g., "no onions", "less spicy").
6. **Notifications:** We will implement Web Push Notifications for real-time customer order updates.
7. **Styling & Animations:** We will use **Tailwind CSS** combined with **GSAP (GreenSock)** for advanced, smooth, and premium animations to ensure a "wow-factor" design.
8. **Background Jobs (Redis vs. BullMQ):** *Answer to your side question:* Redis alone is great for raw pub/sub (GPS tracking) and rate-limiting. However, for background tasks that **must not fail** (like scheduling a notification, processing offline sync queues, or delaying a status update), you need a reliable job queue. **BullMQ** runs *on top of* your existing Redis instance and provides retry logic, delayed jobs, and failure handling. So yes, we should use **BullMQ (backed by Redis)** for background job processing.

## Proposed Architecture & Tech Stack

### Frontend & API (Modular Monolith)
- **Framework:** Next.js 15 (App Router, Server Components, Server Actions)
- **Styling & Animations:** Tailwind CSS + GSAP (GreenSock) for fluid, premium animations.
- **UI Components:** shadcn/ui for accessible, customizable components.
- **Offline & PWA:** Service Workers (Workbox) for offline caching and background sync queues.
- **Authentication:** Better Auth (Handling Admin, Manager, Kitchen, Driver, and Customer roles).

### Database & Backend
- **Database:** Neon Serverless PostgreSQL.
- **ORM:** Drizzle ORM (for type-safe SQL queries).
- **Storage:** Cloudinary (for menu items, restaurant logos, avatars).

### Real-Time, Geolocation & Background Jobs
- **Real-time Layer:** Standalone Express + Socket.IO server running on port 3001.
- **Scaling Strategy:** Phase 1 uses a single Socket.IO instance. Phase 2 scales with multiple instances + Redis Adapter.
- **High-Frequency Real-time:** Redis Geo for driver GPS coordinates and rate-limiting.
- **Pub/Sub Layer:** Redis Pub/Sub for communicating events between Next.js API and Socket.IO server.
- **Background Jobs:** BullMQ (running on Redis) for processing web push notifications and offline sync events.
- **Maps:** Leaflet.js + OpenStreetMap with Nominatim.

## Execution Plan (Phases)

Once approved, we will build the app in the following logical phases:

### Phase 1: Foundation, Auth & Offline Setup
- [x] Initialize Next.js 15 project with Tailwind CSS, GSAP, & shadcn/ui.
- [x] Setup Neon Postgres & Drizzle ORM.
- [x] Configure Better Auth for RBAC.
- [x] Setup PWA infrastructure (Manifest, Service Workers for offline resiliency).
- [x] Configure Redis + BullMQ for background job queues.
- [x] Configure AI Development Tooling (llms.txt, MCP Server, Better Auth Skills).
- [x] Setup pnpm monorepo workspaces for shared architecture.
- [x] Create standalone Express + Socket.IO server with Redis Adapter for real-time architecture.

### Phase 2: Multi-Tenancy & Menu Management
- [x] Setup Next.js Middleware for domain/subdomain routing.
- [ ] Create Admin portal to onboard new restaurants.
- [ ] Database tables for categories, products, modifiers, and variants.
- [ ] Manager dashboard UI to organize the menu.

### Phase 3: POS & Customer Ordering
- [ ] Build Manager/Staff dashboard POS capabilities to punch in walk-in orders.
- [ ] Customer storefront UI (Premium design with GSAP animations).
- [ ] Checkout flow (COD only) supporting variants and special notes.
- [ ] Implement Web Push Notifications for order updates.

### Phase 4: Kitchen, Delivery & Live Tracking
- [ ] Real-time Kitchen Dashboard with offline support.
- [ ] Manager Dashboard to approve/reject orders.
- [ ] Driver Portal (Web-based for Phase 1).
- [ ] High-frequency GPS pinging to Redis.
- [ ] Customer live tracking map view.

### Phase 5 (Future): Native Apps & Payments
- [ ] Integrate 3rd party payment gateways.
- [ ] Build React Native app for drivers to ensure background GPS tracking.

## Core Order & Delivery Workflow (Kitchen → Manager → Driver)
1. **Kitchen** marks order as "Ready". Next.js API updates DB (`orders.status = "ready"`) and publishes `order_ready` event to Redis.
2. **Socket.IO Server** receives the event and emits to the `branch:{branchId}` room.
3. **Manager** (subscribed to branch room) instantly sees the Ready order and manually assigns it to a driver.
4. **Next.js API** creates a delivery record (`deliveries.status = "assigned"`) and publishes `delivery_assigned` event.
5. **Socket.IO Server** receives the event and emits it to the `driver:{driverId}` room.
6. **Driver** receives the new delivery task instantly. Customer also receives a notification.

## Verification Plan

### Automated Tests
- Type checking with TypeScript (`tsc --noEmit`).
- Database schema validation via Drizzle.

### Manual Verification
- **Multi-tenant isolation:** Verify Tenant A cannot see Tenant B's data.
- **Offline Resiliency:** Simulate network disconnects in Chrome DevTools to verify PWA queues orders/updates and syncs upon reconnection.
- **Background Jobs:** Verify BullMQ correctly processes and retries failed Web Push Notifications.
