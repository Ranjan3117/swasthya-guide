# Free Forever Cloud Database Setup (Neon PostgreSQL — 3 Minutes on Phone)

Connect a free **PostgreSQL** database to your Render backend so **customer accounts, 7-day trials, health logs, and paid license keys NEVER reset** when Render's free server sleeps or restarts.

## Step 1 — Create Free PostgreSQL on Neon
1. Open [console.neon.tech](https://console.neon.tech) on your phone browser.
2. Sign in with **GitHub** or **Google** (no credit card required).
3. Tap **Create Project**:
   - Name: `swasthya-guide-db`
   - Region: **AWS Asia Pacific (Singapore)** *(closest & fastest for India)*
   - Plan: **Free**
4. On the dashboard, tap **Connect** → copy the **Connection string** (starts with `postgresql://...`).

## Step 2 — Paste `DATABASE_URL` Into Render
1. Open [dashboard.render.com](https://dashboard.render.com) → tap **`swasthya-guide-api-ziog`**.
2. Open menu **`≡`** → **`Environment`**.
3. Tap **`+ Add Environment Variable`**:
   - **Key:** `DATABASE_URL`
   - **Value:** paste the `postgresql://...` connection string you copied from Neon
4. *(Optional cleanup)* Also update **`GEMINI_MODEL`** from `gemini-2.5-flash` to **`gemini-3.5-flash-lite`** *(the backend already auto-migrates retired 2.5/2.0 model names automatically!).*
5. Tap **`Save, rebuild, and deploy`**.

## Step 3 — Verify Both Are Green
1. Open [swasthya-guide-api-ziog.onrender.com/api/health](https://swasthya-guide-api-ziog.onrender.com/api/health) → verify:
   ```json
   "version":"2.3.0","geminiConfigured":true,"storage":"postgres"
   ```
2. Open your [Admin Panel](https://swasthya-guide-admin-ziog.onrender.com) → **Overview**:
   - **Database Storage:** **`PostgreSQL Persistent ✓`** (green)
   - **Google Gemini AI Status:** **`Connected & Ready`** (green after your first AI question!)
