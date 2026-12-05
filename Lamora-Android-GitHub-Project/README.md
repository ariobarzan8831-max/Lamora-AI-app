# Lamora Android

This repository builds a basic Android WebView wrapper around the supplied Lamora HTML.

## Build APK
1. Upload all files in this folder to a GitHub repository named `Lamora-Android`.
2. Open the **Actions** tab and enable workflows if GitHub asks.
3. Run **Build Lamora APK** using **Run workflow**, or push a commit to `main`.
4. Open the completed workflow run and download the `Lamora-Android-APK` artifact.
5. Extract the downloaded ZIP; it contains `app-debug.apk`.

## Important security note
The supplied HTML contains client-side encoded service credentials. Encoding is not protection. Replace/revoke exposed credentials and move private API calls to a backend before distributing the APK. Anything bundled in an APK can be extracted.
