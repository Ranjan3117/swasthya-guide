# SwasthyaGuide REST API Specification (v1)

Base URL (local dev): `http://localhost:4000` (Android emulator: `http://10.0.2.2:4000`)

## Public Endpoints
- `GET /api/health` — Service health, Gemini configuration state, supported languages (`["en", "hi", "gu"]`)
- `GET /api/app/config` — Maintenance flag, EN/HI/GU announcement banner, trial days, AI limits, emergency numbers
- `GET /api/encyclopedia?lang=en|hi|gu&domain=...&region=...&q=...` — Filtered multilingual health encyclopedia
- `GET /api/encyclopedia/regions` — Available body regions with entry counts
- `GET /api/encyclopedia/:id?lang=en|hi|gu` — Full topic details & research highlights
- `GET /api/research/pubmed?q=...&limit=5` — Live peer-reviewed research papers from NCBI PubMed (free, no key required)
- `GET /api/research/drug?name=...` — Live medication indications, purpose & warnings from OpenFDA Drug Label API (free, no key required)

## Auth Endpoints
- `POST /api/auth/register` — `{ name, email, password, deviceId, preferredLanguage }` (starts server-verified 7-day trial, anchored to `deviceId`)
- `POST /api/auth/login` — `{ email, password, deviceId }`
- `GET /api/auth/me` — Bearer token required; returns user + live entitlement
- `PATCH /api/auth/language` — `{ preferredLanguage: "en" | "hi" | "gu" }`

## License & Entitlement Endpoints (Bearer token)
- `GET /api/license/status` — Live entitlement (`owner` | `pro` | `trial` | `expired`), days remaining, AI usage quota
- `POST /api/license/redeem` — `{ code: "HLTH-XXXX-XXXX-XXXX", deviceId }` (atomic redemption + device binding)

## Health Tracker Endpoints (Bearer token)
- `GET /api/tracker/logs?type=...` — List personal logs (up to 200 latest)
- `POST /api/tracker/logs` — `{ type, value, numericValue?, unit, note, recordedAt? }`
- `DELETE /api/tracker/logs/:id` — Delete user-owned log entry

## AI Guide Endpoint (Bearer token + Active Trial/Pro/Owner)
- `POST /api/ai/ask` — `{ question, mode: "simple" | "deep", language?: "en" | "hi" | "gu", domain? }`
  - Returns deterministic red-flag triage (`isEmergency`, `urgency`, `emergencyNumbers`), AI answer (`gemini` or `local_grounded_fallback`), citations, disclaimer, and updated entitlement quota.

## Admin Console Endpoints (Bearer token + `role === "admin"`)
- `GET /api/admin/overview` — KPI counts & redeemed INR revenue
- `GET /api/admin/users` — All users with computed entitlements
- `POST /api/admin/users/:id/extend-trial` — `{ days: 1..365 }`
- `POST /api/admin/users/:id/block` — `{ blocked: boolean }`
- `GET /api/admin/keys` — List all license keys
- `POST /api/admin/keys` — `{ plan: "30d" | "365d" | "lifetime", count, maxDevices, priceInr, paymentRef, note }`
- `POST /api/admin/keys/:id/revoke` — Revoke key & strip active Pro access
- `POST /api/admin/keys/:id/reset-devices` — Clear bound devices for phone transfers
- `GET /api/admin/settings` — Read global app settings
- `PATCH /api/admin/settings` — Update limits, trial days, maintenance flag, EN/HI/GU announcements
- `GET /api/admin/audit-logs` — Recent security & owner action trail
