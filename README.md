# Prakriti (प्रकृति) — Farm-Direct Organic Marketplace

A bilingual (**English / हिन्दी**) farm-direct organic food marketplace for India, connecting buyers directly with verified farmers and organic sellers.

**Live Website:** https://prakriti-orpin.vercel.app/

## Features
- **Two Buying Modes:** Shop retail quantities or buy **directly from farmers** at bulk farm-gate pricing with MOQ (Minimum Order Quantity).
- **Neighbourhood Food Clubs & Vault:** Pool orders with nearby neighbours to meet a farmer's bulk MOQ before a custom deadline; unfilled clubs automatically credit members' Vault for easy refunds.
- **Role-Based Dashboards:** Dedicated workflows for **Customers** (orders, 7-stage tracking, subscriptions, Vault, rewards), **Farmers** (harvests, MOQ direct offers, direct orders, wholesale requests, settlements), **Sellers**, and **Admins**.
- **Email OTP Verification & Payments:** 6-digit email OTP verification on registration via EmailJS, and online checkout/refunds powered by Razorpay.
- **Pan-India Location Picker & Bilingual UI:** Interactive OpenStreetMap/Leaflet location selection across Indian states/UTs and full `EN` / `हिन्दी` switching.
- **Eco Impact & Rewards:** Plastic-avoidance tracking, eco calculator, green points, eco quiz, and reward wheel.

## Tech Stack
- **Frontend:** React 18, Vite 5, Zustand, React Router, Three.js / WebGL, GSAP + ScrollTrigger, Lenis, Framer Motion, Leaflet
- **Backend:** Node.js, Express 5, PostgreSQL, Zod, JWT, bcryptjs, Razorpay, EmailJS

## Local Setup

### 1. Frontend
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production bundle in dist/
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env   # configure your local environment variables
npm run migrate
npm run seed
npm run dev            # http://localhost:4000
```
