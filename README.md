# Primetrade.AI - Scalable Notes App

A production-grade Notes application built with a high-end SaaS aesthetic, featuring JWT authentication, Role-Based Access Control (RBAC), and cloud-optimized caching.

## 🚀 Key Features
- **Premium UI**: Handcrafted with **Tailwind CSS v4** and **Framer Motion** for a smooth, professional SaaS feel (inspired by Linear/Vercel).
- **Authentication**: Secure JWT-based login/registration with `bcryptjs` password hashing.
- **RBAC**: Multi-role system (Admin vs. User) with conditional UI and API access.
- **Cloud-Native Caching**: Integrated **Upstash Redis** for sub-millisecond data retrieval.
- **DB Optimization**: PostgreSQL with optimized indexing on `userId` for high-concurrency retrieval.
- **Performance Logging**: Real-time Cache Hit/Miss logging in the backend console.
- **API Documentation**: Interactive Swagger UI at `/api-docs`.

## 🛠️ Tech Stack
- **Backend**: Node.js, Express, Sequelize (ORM), PostgreSQL (Neon), Redis (Upstash).
- **Frontend**: React (Vite), **Tailwind CSS v4**, Framer Motion, Axios, Lucide React, Sonner.

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- Active PostgreSQL & Redis connection strings (already configured in `.env`)

### Setup
1. **Clone & Install**:
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend
   cd ../frontend && npm install
   ```
2. **Launch**:
   ```bash
   # Start Backend (Port 5000)
   cd backend && npm run dev
   
   # Start Frontend (Port 5173)
   cd frontend && npm run dev
   ```

### API Documentation
Visit: `http://localhost:5000/api-docs` to explore the REST API.

---

## 📈 Scalability Patterns

### 1. Horizontally Scalable Auth
The use of stateless **JWT** allows the backend to scale across multiple instances without shared session state, easily managed behind an Nginx load balancer.

### 2. High-Performance Caching
Implemented the **Cache Aside** pattern. Frequent queries (like `GET /notes`) are served from Redis. Database indices on foreign keys ensure that even cache-misses remain fast as the dataset grows.

### 3. Cloud-Optimized Infrastructure
Leveraging serverless PostgreSQL (Neon) and Redis (Upstash) allows the application to scale storage and caching layers independently of the compute instances.

### 4. Modular Frontend Architecture
The UI is built with a utility-first design system in Tailwind v4, ensuring minimal CSS bundle size and extreme maintainability compared to traditional component libraries.

