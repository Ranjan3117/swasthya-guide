# SwasthyaGuide — System Architecture (Phase 1)

## Components

1. **Mobile App (`mobile_app/`) — Flutter 3.50**
   - Languages: **English (`en`), Hindi (`hi`), Gujarati (`gu`)** via Flutter `.arb` l10n (`lib/l10n/`).
   - MVVM + Controller pattern (`AppController`) with `ApiClient` + embedded offline encyclopedia fallback.
   - Screens: Onboarding/Auth, Home Dashboard, Body Map & Encyclopedia, Dual-Mode AI Guide (`Simple` vs `Deep Clinical`), Health Tracker, Trial/License Access.

2. **Backend API (`backend/`) — Node.js 22 + Express + TypeScript**
   - Atomic JSON persistence (`data/swasthya_db.json`) for zero-config Phase 1 local testing behind clean repository boundaries ready for **Cloud Firestore** migration.
   - **Never embed Gemini API keys or admin passwords in the APK.** All AI calls route through `POST /api/ai/ask` on the backend.
   - **Server-enforced 7-day trial** anchored to both user account and `deviceId` (anti-abuse against reinstall/clock tampering).
   - **Manual payment → cryptographic License Keys** (`HLTH-XXXX-XXXX-XXXX`), plans `30d` / `365d` / `lifetime`, device limits, device reset, and instant revocation.
   - **Deterministic emergency triage** (`108 / 112` India, `14416` Tele-MANAS) in EN/HI/GU before any AI output.

3. **Admin Console (`admin-panel/`) — React + Vite + TypeScript**
   - Owner-only login (enforced server-side via `role === 'admin'`).
   - Overview KPIs, License Key Generator, Users & Trial Controls (`+7d`, Block/Unblock), Global Settings & Multilingual Announcements, and Audit Log.

## Firebase / Google Cloud Migration Path (Phase 2+)

When ready to host live:
1. Replace `backend/src/db/database.ts` with Firestore Admin SDK collections: `users`, `trialDevices`, `licenseKeys`, `healthLogs`, `aiUsage`, `auditLogs`, `settings`.
2. Deploy `backend/` to **Cloud Run** (or Cloud Functions) with `JWT_SECRET`, `GEMINI_API_KEY`, and `ADMIN_PASSWORD` stored in Secret Manager.
3. Host `admin-panel/dist` on **Firebase Hosting**.
4. Disable `android:usesCleartextTraffic="true"` in `mobile_app/android/app/src/main/AndroidManifest.xml` once pointing to HTTPS.
5. Set up a release signing keystore (`key.properties`) for signed production APKs.
