# Lamora — لامورا

دستیار هوشمند فارسی با گفت‌وگوی صوتی فارسی (شنیدن + پاسخ صوتی + نمایش کامل گفتگو در بخش ویس).

ساخته شده توسط آریوبرزن

## ساخت APK با GitHub Actions
1. یک ریپازیتوری **Private** بساز و کل این پوشه را push کن (شاخه‌ی `main`).
2. تب **Actions** ← `Build Android APK` (خودکار اجرا می‌شود یا با Run workflow).
3. بعد از اتمام، از پایین صفحه‌ی run، فایل `lamora-apk` را دانلود کن؛ داخلش `app-debug.apk` است.
4. APK را روی گوشی نصب کن (نصب از منبع ناشناس را اجازه بده) و مجوز میکروفون را تأیید کن.

## نسخه‌ی وب (اختیاری)
Settings ← Pages ← Source: **GitHub Actions**. بعد از push، نسخه‌ی وب روی HTTPS در دسترس است (میکروفون فقط روی HTTPS کار می‌کند).

## ساختار
```
www/index.html        ← خود برنامه
www/native-speech.js  ← تشخیص گفتار فارسی برای اندروید
www/icon.png          ← آیکون نسخه‌ی وب
android-icons/        ← آیکون‌های برنامه‌ی اندروید (در ساخت APK جایگزین می‌شود)
assets/icon-1024.png  ← آیکون اصلی ۱۰۲۴ پیکسلی
capacitor.config.json
package.json
.github/workflows/    ← ساخت APK و انتشار وب
```
