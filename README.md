# ShopVerse — Enterprise-Grade Full-Stack E-Commerce Capstone Platform

ShopVerse is a production-ready, full-stack, enterprise-grade e-commerce application designed to demonstrate advanced concepts in modern web engineering. It features a Next.js frontend, an Express/Node.js backend, a MongoDB database, and is managed as a unified workspace.

## Repository Layout
- [client/](file:///c:/movie/shopverse/client): Next.js frontend application.
- [server/](file:///c:/movie/shopverse/server): Express.js backend API.
- [docs/](file:///c:/movie/shopverse/docs): Architectural diagrams, design documentation, and setup manuals.

## Core Features
1. **Advanced Routing & Rendering**: Implements Next.js App Router with server-side rendering (SSR), static site generation (SSG), dynamic routes, and route guards.
2. **State Management**: Redux Toolkit & RTK Query for client-side caching, global cart states, and authenticated user contexts.
3. **Database Architecture**: Highly optimized Mongoose schemas featuring indexes, pre-save middleware, virtual fields, and aggregation pipelines.
4. **Security & Hardening**: JWT + HTTP-only cookies, password hashing (bcrypt), XSS/CSRF mitigations, rate limiting, and input sanitization.
5. **Dashboard Suite**: Real-time sales analytics and inventory monitoring.
6. **Responsive Layouts**: Fully responsive interface utilizing Tailwind CSS, interactive transitions, and dark/light modes.

## Quick Start (Development)
1. Install dependencies at the root:
   ```bash
   npm install
   ```
2. Configure `.env` files in both the `client` and `server` folders using the templates provided.
3. Boot the development services simultaneously:
   ```bash
   npm run dev
   ```

For detailed documentation, please refer to the files in the `docs` folder.
