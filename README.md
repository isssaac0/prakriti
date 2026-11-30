# Prakriti (प्रकृति) — Farm-Direct Organic Food Marketplace

A bilingual (**English / हिन्दी**), full-stack organic food marketplace for India connecting verified regional farmers and organic collectives directly with households. Built with a WebGL/Three.js interactive storefront, GSAP scroll choreography, and an ACID-transactional Express + PostgreSQL backend.

---

## Live Links

| Resource | URL |
|---|---|
| **Frontend (Vercel)** | https://prakriti-orpin.vercel.app/ |
| **Backend API (Render)** | https://prakriti-api-kbux.onrender.com/ |
| **GitHub Repository** | https://github.com/isssaac0/prakriti |

---

## Key Features

- **Dual Buying Modes:** Shop **From the Retailer** (any quantity, 24–48h delivery) or **Directly from the Farmer** (lower farm-gate prices with Minimum Order Quantity enforcement, 3–7 day dispatch) across 39 organic products and 8 categories.
- **Bilingual Storefront (EN / हिन्दी):** Instant language toggle across navigation, product catalog, recipes, editorial articles, and notifications.
- **Community Food Clubs & Vault:** Locality-based group buying where neighbours pool orders to unlock bulk pricing; unfilled clubs automatically credit members' Vault with optional refunds to the original payment method.
- **Subscription Baskets:** Configurable Daily, Alternate-day, or Weekly essential plans (1, 3, or 6 months with 8%–15% savings) with pause, resume, and cancel controls.
- **Gamified Rewards & Eco Impact:** Server-decided 8-segment Reward Wheel (unlocked on ₹1,000+ orders), 5-question Eco Quiz, Green Challenges, plastic-saved tracking (`0.18 kg` per order), interactive impact calculator, and a 3D India delivery globe.
- **Smart Recipe Finder & Journal:** 12 bilingual Indian recipes ranked by ingredients already in your kitchen with one-click cart additions, plus 5 long-form articles on sustainable farming.
- **Four Role-Based Dashboards & RBAC:** Dedicated portals for **Customer**, **Seller**, **Farmer**, and **Admin** with strict route and API role isolation.
- **7-Stage Order Tracking & Verified Reviews:** Item-level fulfillment tracking from *Order Placed* to *Delivered*, with seller/farmer ratings restricted to verified buyers with delivered orders.
- **Payments & Concurrency Safety:** Server-authoritative pricing, sorted `SELECT ... FOR UPDATE` inventory locking, Razorpay Checkout & HMAC-SHA256 webhook verification, and Cash-on-Delivery (COD).

---

## Tech Stack

### Frontend
- **Framework & Build:** React 18, Vite 5, React Router v6
- **State & Localization:** Zustand (persisted session/cart), custom EN/HI i18n
- **3D & Shaders:** Three.js, custom GLSL shaders (FBM hero background & globe atmosphere), glTF (`avocado.glb`) + Blender Python pipeline (`blender/generate_produce.py`)
- **Motion & UI:** GSAP + ScrollTrigger, Lenis smooth scroll, Framer Motion, Figma-tokenized CSS (`figma/DESIGN_SYSTEM.md`)

### Backend
- **Runtime & Framework:** Node.js (≥ 18), Express 5 (modular monolith)
- **Validation & Security:** Zod, Helmet, CORS, Express Rate Limit, JWT, bcryptjs
- **Payments & Media:** Razorpay Node SDK (HMAC-SHA256 Checkout & Webhooks), Cloudinary + Multer (optional product image uploads)

### Database, Testing & DevOps
- **Database:** PostgreSQL 16 (`pg` with numbered SQL migrations in `backend/migrations/`)
- **Testing:** Vitest + Supertest (63 integration tests across 6 suites)
- **Containerization:** Docker & Docker Compose (`backend/Dockerfile`, `backend/docker-compose.yml`)

---

## Project Structure

```text
prakriti/
├── src/                    # React frontend (pages, 3D components, Zustand store, i18n)
├── public/models/          # 3D glTF assets (avocado.glb)
├── blender/                # Blender Python script for 3D produce generation
├── figma/                  # Design system tokens & motion specification
├── backend/
│   ├── migrations/         # PostgreSQL SQL schema migrations
│   ├── seed/               # Seed catalog data
│   ├── src/
│   │   ├── routes/         # Express routers (auth, catalog, commerce, engage, admin)
│   │   └── services/       # Business logic (orders, payments, clubs, subs, rewards)
│   ├── tests/              # Vitest + Supertest integration test suites
│   └── docker-compose.yml  # Local/production container orchestration
└── report/                 # Project documentation & SRS template
```

---

## Local Setup

### Prerequisites
- **Node.js** v18 or higher
- **PostgreSQL** 16 (or Docker Desktop)

### 1. Clone the Repository
```bash
git clone https://github.com/isssaac0/prakriti.git
cd prakriti
```

### 2. Configure Environment Variables
Copy the example environment files and fill in your own local values:

```bash
# Root (frontend)
cp .env.example .env

# Backend
cp backend/.env.example backend/.env
```

**Frontend (`.env`):**
```env
# Leave empty in dev (Vite proxies /api to localhost:4000); set full API URL in production
VITE_API_URL=
```

**Backend (`backend/.env`):**
```env
NODE_ENV=development
PORT=4000
DATABASE_URL=postgres://<db_user>:<db_password>@localhost:5432/<db_name>
JWT_SECRET=<your_random_32_plus_char_secret>
CORS_ORIGINS=http://localhost:5173

# Optional — required only for online Razorpay payments (COD works without these)
RAZORPAY_KEY_ID=<your_razorpay_key_id>
RAZORPAY_KEY_SECRET=<your_razorpay_key_secret>
RAZORPAY_WEBHOOK_SECRET=<your_razorpay_webhook_secret>

# Optional — required only for product image uploads
CLOUDINARY_URL=<your_cloudinary_url>
```

### 3. Install, Migrate, Seed & Run Backend
```bash
cd backend
npm install
npm run migrate
npm run seed
npm run dev
```
The API server starts on `http://localhost:4000`.

### 4. Install & Run Frontend
Open a second terminal at the repository root:
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

### 5. Run Tests (Optional)
With a test PostgreSQL database configured via `TEST_DATABASE_URL`:
```bash
cd backend
npm test
```

### Docker Compose (Alternative)
```bash
cd backend
JWT_SECRET=<your_random_32_plus_char_secret> docker compose up --build
```
