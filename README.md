# World-Class Matrimonial Platform

This repository contains the full source code for the flagship, production-ready matrimonial platform.

## Architecture

The project is structured into two main independent repositories located inside this folder:
- `/matrimonial-backend` (Node.js, Express, Prisma, PostgreSQL)
- `/matrimonial-frontend` (React 18, Vite, Zustand, Tailwind CSS, Framer Motion)

## Getting Started

### 1. Database Setup
Ensure you have PostgreSQL running. Set up your environment variables inside the backend:
```bash
cd matrimonial-backend
cp .env.example .env
# Edit DATABASE_URL in .env
```

### 2. Backend Initialization
```bash
cd matrimonial-backend
npm install
npx prisma db push     # Sync schema to database
npx prisma generate    # Generate Prisma Client
npm run dev            # Start API on port 5000
```

### 3. Frontend Initialization
```bash
cd matrimonial-frontend
npm install
npm run dev            # Start React app on port 5173
```

## Features Complete
- **Authentication**: Secure JWT-based Login and multi-step Registration wizard.
- **Premium UI/UX**: Tailwind design system with deep Navy (`#1A3A5C`) and Warm Gold (`#C9963A`).
- **Discovery**: Dynamic search page with filtering capabilities and animated profile cards.
- **Data Layer**: Fully complete Prisma schema handling Users, Profiles, Partner Preferences, Connections, Chats, and Subscriptions.
- **Mock Integrations**: Built-in stubs for Webhook payments and mocked API responses.

## Future Testing
End-to-end testing can be achieved by installing Playwright in the frontend:
`npm init playwright@latest` and running `npx playwright test`.

*Note: Developed and finalized by Antigravity AI.*
