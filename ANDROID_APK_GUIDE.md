# Shivalinga — Android APK (GitHub Actions + Capacitor)

इस प्रोजेक्ट में अब **Android APK** ऑटोमैटिक बनाने के लिए GitHub Actions सेटअप तैयार है।

## 1) सीधे फोन में इंस्टॉल करने के लिए `.apk` डाउनलोड करें

1. इस प्रोजेक्ट को **GitHub से सिंक (push)** कर दीजिए।
2. अपना GitHub रिपॉजिटरी खोलिए और ऊपर **Actions** टैब पर क्लिक कीजिए।
3. बाईं तरफ **Build Android APK** चुनिए।
4. नई रन अपने आप शुरू हो जाएगी (न हो तो दाईं ओर **Run workflow** दबाइए)।
5. 4–8 मिनट बाद जब रन हरे निशान (✓) से पूरी हो जाए, तो उस पर क्लिक करके नीचे **Artifacts** से **`Shivalinga-Android-APK`** डाउनलोड कीजिए।
6. ZIP को अनज़िप करें — अंदर **`Shivalinga-debug.apk`** मिलेगी। इसे Android फोन में खोलकर **"Install from unknown sources"** की अनुमति देकर इंस्टॉल कर लें।

> पूरा ग्रंथ कोष (तन्त्रालोक के सभी 37 आह्निक सहित), 3D शिवलिंग गर्भगृह, थीम्स और ऑडियो ध्यान ऐप के अंदर ही पैक होते हैं — इसलिए यह APK **ऑफलाइन** भी चलती है।

## 2) भविष्य में Google Play Store के लिए `.aab` (Optional)

अगर बाद में Play Store पर पब्लिश करना हो, तो अपने GitHub रिपो में **Settings → Secrets and variables → Actions** में ये 4 secrets जोड़ दें:
- `ANDROID_KEYSTORE_BASE64` (आपकी `.jks` / `.keystore` फाइल का base64)
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

इसके बाद **Actions** चलाने पर `.apk` के साथ-साथ साइन्ड **`Shivalinga-PlayStore-AAB`** (`.aab`) भी अपने आप बन जाएगा।
