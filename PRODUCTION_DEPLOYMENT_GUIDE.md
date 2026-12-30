# Production Deployment Guide — Yuvanika Studio Revamp

**Project:** Yuvanika Studio (`yuvanika-studio`)  
**Domain:** `yuvanika.com`  
**Target Platform:** Vercel (Recommended) + Turso SQLite / LibSQL (Database)  

---

## 1. Prerequisites
- Node.js 18+ / 20+ installed locally.
- Vercel CLI (`npm i -g vercel`) or Vercel Dashboard access.
- Turso Database account or LibSQL compatible server.

---

## 2. Environment Variables Configuration
Configure the following environment variables in your production environment (Vercel Project Settings → Environment Variables):

| Variable Name | Description | Example / Format |
|---------------|-------------|------------------|
| `DATABASE_URL` | Primary database connection string | `libsql://your-db.turso.io` |
| `TURSO_DATABASE_URL` | LibSQL database URL | `libsql://your-db.turso.io` |
| `TURSO_AUTH_TOKEN` | Turso database authentication token | `eyJh...` |
| `ADMIN_PASSCODE` | Secure owner passcode for `/admin` access | `YourSecurePasscode2026!` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 Measurement ID | `G-XXXXXXXXXX` |

---

## 3. Database Setup & Migration
1. Initialize your Turso database:
   ```bash
   turso db create yuvanika-production
   ```
2. Generate the database connection URL and auth token:
   ```bash
   turso db show --url yuvanika-production
   turso db tokens create yuvanika-production
   ```
3. Run Prisma migrations against the production database:
   ```bash
   npx prisma db push
   ```
4. Seed initial production portfolio and system data (if applicable):
   ```bash
   npx prisma db seed
   ```

---

## 4. Production Build & Verification
Before deploying to production, run local build verification:
```bash
npm run typecheck
npm run build
```
Ensure zero TypeScript compilation errors and successful page generation.

---

## 5. Deployment Steps
1. Push your repository to GitHub (`main` branch).
2. Import the repository into Vercel.
3. Configure project settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `prisma generate && next build`
   - **Output Directory:** `.next`
4. Add all required production environment variables.
5. Click **Deploy**.

---

## 6. Backup & Recovery Procedure
- **Backup Frequency:** Automated daily backups via Turso database management.
- **Manual Backup:**
  ```bash
  turso db dump yuvanika-production > backup-$(date +%Y%m%d).sql
  ```
- **Recovery Procedure:**
  ```bash
  turso db create yuvanika-restored
  turso db shell yuvanika-restored < backup-YYYYMMDD.sql
  ```

---

## 7. Domain & HTTPS Configuration
1. Point your domain (`yuvanika.com` and `www.yuvanika.com`) to Vercel DNS or add CNAME records.
2. Enable automatic SSL/TLS certificate generation in Vercel.
3. Configure canonical redirect from `www.` to root domain (or vice-versa).
