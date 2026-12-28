# SwasthyaGuide (Phase 1)

Multilingual full-stack health companion (**English • हिन्दी • ગુજરાતી**) featuring:
- **Flutter Android APK (`mobile_app/`)** — Home, Body Map & Disease Library, Dual-Mode AI Guide (Simple / Deep Clinical), Vitals Tracker, and License Key Activation.
- **Backend API (`backend/`)** — Auth, server-verified 7-day trial with device anti-abuse, cryptographic license keys, multilingual encyclopedia seed, deterministic red-flag emergency triage (`108 / 112`), and Gemini API proxy.
- **Admin Panel (`admin-panel/`)** — Owner console for manual-payment key issuance, user/trial control, device reset/revocation, multilingual announcements, and audit trail.

## Cloud Hosting (Phone-Only / Live HTTPS)
Deploy **both** the Backend API (`swasthya-guide-api`) and Admin Panel (`swasthya-guide-admin`) directly from your phone browser using [`render.yaml`](render.yaml). See the full step-by-step guide in [`docs/CLOUD_HOSTING.md`](docs/CLOUD_HOSTING.md).

## Quick Start (Local Development)

### 1. Backend API (`http://localhost:4000`)
```bash
cd backend
cp .env.example .env
# Edit .env: set a strong JWT_SECRET, ADMIN_PASSWORD, and your free Google GEMINI_API_KEY
npm install
npm run build
npm test
npm run dev
```

Default dev owner login (change immediately in `.env`):
- Email: `owner@swasthyaguide.local`
- Password: `ChangeMeAdmin!2026`

### 2. Admin Panel (`http://localhost:5173`)
```bash
cd admin-panel
npm install
npm run dev
```

### 3. Flutter Mobile App & Android APK
```bash
cd mobile_app
flutter pub get
flutter gen-l10n
flutter test
flutter build apk --release
```

> **Android emulator tip:** `http://10.0.2.2:4000` points to `localhost:4000` on your host computer. On a real phone, enter your backend's LAN IP or deployed HTTPS URL in the app's **Backend Server URL** field.

## Important Safety Note
SwasthyaGuide is an educational health reference and tracking companion—not a substitute for licensed doctors, dentists, or eye specialists. Emergency symptoms trigger immediate warnings to call **108 / 112** (India).
