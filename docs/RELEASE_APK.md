# SwasthyaGuide Android APK Release & Signing Guide

## Installing the Downloadable APK
1. Download `SwasthyaGuide-v2.0.0-phase2.apk` from the **GitHub Releases** page (or project attachments).
2. On your Android phone, tap the `.apk` file.
3. If prompted, allow **"Install unknown apps"** for your browser/file manager.
4. Open **SwasthyaGuide**.
   - Tap **Explore Offline Preview** immediately to use the interactive Body Map, Health Rings, and starter EN/HI/GU encyclopedia without any server.
   - To enable **live Gemini AI, 7-day trials, license keys, PubMed & OpenFDA**, start `backend/` (or deploy it to HTTPS) and set **Backend Server URL** inside the app's sign-in screen.

## Building a Production-Signed APK (Recommended for Distribution)
Generate your own private release keystore **outside git** (never commit `.jks` or `key.properties`):

```bash
keytool -genkey -v -keystore ~/swasthya-upload.jks \
  -keyalg RSA -keysize 2048 -validity 10000 -alias swasthya
```

Create `mobile_app/android/key.properties` (already ignored by `.gitignore`):
```properties
storePassword=YOUR_PASSWORD
keyPassword=YOUR_PASSWORD
keyAlias=swasthya
storeFile=/absolute/path/to/swasthya-upload.jks
```

And switch `android:usesCleartextTraffic="false"` in `AndroidManifest.xml` once your backend runs over HTTPS.
