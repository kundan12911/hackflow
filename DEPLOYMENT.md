# 🚀 HackFlow Production Deployment Guide

Follow these steps to deploy HackFlow to production using Vercel (Frontend) and Railway (API).

## 1. Environment Variables Checklist

Ensure these variables are set in both Vercel and Railway (where applicable).

| Variable | Source | Required for |
|----------|--------|--------------|
| `DATABASE_URL` | Supabase | API & Web |
| `DIRECT_URL` | Supabase | API (Migrations) |
| `CLERK_SECRET_KEY` | Clerk | API & Web |
| `CLERK_PUBLISHABLE_KEY` | Clerk | API & Web |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk | Web |
| `NEXT_PUBLIC_API_URL` | Railway URL | Web |
| `APP_DOMAIN` | Your Domain | Web & API |
| `RESEND_API_KEY` | Resend | API |

## 2. API Server (Railway)

1. Connect your GitHub repository to [Railway](https://railway.app/).
2. Select the `apps/api` folder or let Railway use the root `railway.json` (it's configured to target the API).
3. Add the environment variables listed above.
4. Railway will automatically build and deploy the standalone tRPC server.

## 3. Web Application (Vercel)

1. Connect your GitHub repository to [Vercel](https://vercel.com/).
2. Set the **Root Directory** to `apps/web`.
3. Vercel will detect `vercel.json` and use the monorepo build command: `cd ../.. && pnpm build --filter @hackflow/web`.
4. Add the environment variables.
5. **CRITICAL**: Ensure `NEXT_PUBLIC_API_URL` points to your Railway deployment.

## 4. Multi-Tenant Domains

1. In Vercel, add your main domain (e.g., `hackflow.dev`).
2. Configure a **Wildcard Domain** (`*.hackflow.dev`) in Vercel to allow subdomains to work.
3. Ensure the `APP_DOMAIN` env var matches this domain exactly.

## 5. CI/CD

The `.github/workflows/ci.yml` is already set up. Every push to `main` will trigger a build, lint, and typecheck to ensure no breaking changes reach production.
