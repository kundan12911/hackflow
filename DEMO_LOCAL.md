# 🎮 HackFlow Local Demo Guide

Follow these steps to experience the full multi-tenant platform on your local machine.

## 1. Zero-Dependency Database (SQLite)

The platform is configured to use **SQLite** for the local demo. This means you don't need Docker or a manual PostgreSQL installation. 

The database file `dev.db` is automatically created in the root directory.

## 2. Environment Setup

Run the seeding script to create a "Demo" tenant and hackathon:

```bash
pnpm db:seed
```

This will create:
- **Tenant**: HackFlow Demo (slug: `demo`)
- **Hackathon**: HackFlow Global 2026
- **Judging**: A standard evaluation rubric with 4 criteria.

## 3. Launch the Platform

Start both the API server and the Web application in parallel using Turborepo:

```bash
pnpm dev
```

## 4. Explore the Portals

Open your browser and navigate to the following URLs:

### 🏠 Participant Portal (Tenant landing page)
Go to: **[http://demo.lvh.me:3001](http://demo.lvh.me:3001)**
*   *Fallback*: [http://localhost:3001/demo](http://localhost:3001/demo)

### 🔐 Organizer Dashboard (Admin Panel)
Go to: **[http://demo.lvh.me:3001/demo/admin](http://demo.lvh.me:3001/demo/admin)**
*   *Fallback*: [http://localhost:3001/demo/admin](http://localhost:3001/demo/admin)

### ⚖️ Judging Portal
Go to: **[http://demo.lvh.me:3001/demo/admin/judging](http://demo.lvh.me:3001/demo/admin/judging)**

---

## 🛠 Troubleshooting

### 1. Port Conflicts
Next.js will automatically try ports `3001`, `3002`, `3003`, etc., if `3000` is already in use. 
**Check your terminal output** for a line like:
`Local: http://localhost:300X`

If it says `3001`, use `3001` in your browser.

### 2. DNS Issues (lvh.me)
If `demo.lvh.me` does not load, use the **Fallback** URLs above (`localhost:3001/demo`).

### 3. Clerk Connection
If you see a blank page or errors related to `clerk.accounts.dev`:
*   Ensure you have an active internet connection.
*   Disable VPNs or Ad-blockers that might be interfering with Clerk.

---

> [!TIP]
> **Subdomain Resolution**: The magic happens in the middleware. By setting `APP_DOMAIN="lvh.me"`, the app correctly identifies `demo` as the tenant slug from the hostname `demo.lvh.me`.
