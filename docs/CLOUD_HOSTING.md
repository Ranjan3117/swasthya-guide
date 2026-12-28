# Cloud Hosting Guide (Phone-Only Deployment on Render)

Deploy **both** the SwasthyaGuide **Backend API** and **Admin Panel** directly from your phone browser with HTTPS — no computer required.

---

## Step 1 — Get a Free Google Gemini API Key (Optional but Recommended)
1. Open [Google AI Studio](https://aistudio.google.com/apikey) on your phone browser.
2. Sign in with your Google Account → tap **Create API key** → copy it.
   *(Never paste this key into the Android APK — it only goes into your backend's environment variables.)*

---

## Step 2 — Deploy Both Services on Render (One Blueprint)
1. Open [dashboard.render.com](https://dashboard.render.com) in Chrome on your phone.
2. Sign in with **GitHub** (`Ranjan3117`).
3. Tap **New + → Blueprint**.
4. Select your repository: **`Ranjan3117/swasthya-guide`**.
   Render automatically detects [`render.yaml`](../render.yaml) and creates **2 services** in the Singapore region (fast from India):
   - **`swasthya-guide-api`** (Backend API — `https://swasthya-guide-api.onrender.com`)
   - **`swasthya-guide-admin`** (Admin Panel — `https://swasthya-guide-admin.onrender.com`)
5. Fill in the 3 prompted secret values:
   - `ADMIN_EMAIL` → your private owner email (e.g. `yourname@gmail.com`)
   - `ADMIN_PASSWORD` → a strong password you will remember
   - `GEMINI_API_KEY` → paste your Google AI Studio key (or leave blank to start in grounded fallback mode)
6. Tap **Apply** and wait ~2–3 minutes until both show **Live**.

---

## Step 3 — Verify Your Live URLs
- **API health check:** Open `https://swasthya-guide-api.onrender.com/api/health` → you should see `"status":"ok"`.
- **Admin Panel:** Open `https://swasthya-guide-admin.onrender.com` on your phone browser → sign in with your `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
- *(If Render assigns a slightly different subdomain name, copy the exact `swasthya-guide-admin` URL into `swasthya-guide-api`'s `CORS_ORIGINS` env var, and copy the exact `swasthya-guide-api` URL into `Backend API URL` on the login screen.)*

---

## Step 4 — Connect Your Android APK & Sell Subscriptions
1. Open **SwasthyaGuide** on your Android phone.
2. Tap **Backend Server URL** on the Sign In screen and enter your live HTTPS backend URL (e.g. `https://swasthya-guide-api.onrender.com`).
3. **Owner Login:** Sign in with `ADMIN_EMAIL` + `ADMIN_PASSWORD` → permanent **`Owner Full Access`** + **`∞`** AI limit.
4. **Customer Flow:**
   - Share your APK with customers; they tap **Create Account** → server starts a **7-day trial** locked to their account + `Device ID`.
   - After they pay you manually (UPI / bank transfer), open your hosted **Admin Panel** on your phone → **License Keys** → choose `30d`, `365d`, or `lifetime`, enter price (₹) + UPI reference → tap **Generate Key(s)** → copy and WhatsApp the `HLTH-XXXX-XXXX-XXXX` code to the buyer.
   - Buyer opens the app's **Access** tab → pastes the code → taps **Unlock Full Access**.

---

## CRITICAL Production Warning Before Charging Real Customers
- **Render's free web tier uses an ephemeral disk.** Whenever the free server restarts or redeploys, `data/swasthya_db.json` resets!
- **For testing & demos:** Render Free works great immediately.
- **Before selling paid subscriptions:** Upgrade `swasthya-guide-api` to Render Starter + attach a **1 GB Persistent Disk** mounted at `/var/data` and set `DATA_FILE_PATH=/var/data/swasthya_db.json` (or migrate `backend/src/db/database.ts` to Cloud Firestore / PostgreSQL so users and paid license keys are permanently durable).
- **HTTPS Security:** Once your backend URL is live over HTTPS, we can bake it directly as the app's default URL, turn off `usesCleartextTraffic` in `AndroidManifest.xml`, and rebuild a fresh APK automatically on GitHub Actions.
