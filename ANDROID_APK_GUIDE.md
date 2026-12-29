# Shivalinga — Android APK (GitHub Push -> Direct Download)

इस प्रोजेक्ट में **GitHub Push** करते ही अपने आप Android `.apk` बनने और सीधे डाउनलोड होने का पूरा सेटअप तैयार है।

## 1) Push करते ही Direct `.apk` कैसे डाउनलोड करें

1. नीचे चैट में दिए **Push to GitHub** बटन से अपना कोड GitHub रिपॉजिटरी पर push/sync करें।
2. GitHub रिपॉजिटरी में अपने आप **Build Android APK** workflow (`main` या `master` branch पर) शुरू हो जाएगा (~4–7 मिनट)।
3. Build पूरा होते ही आपको **दो जगह से APK** मिल जाएगी:
   - **सबसे आसान (Direct APK, बिना ZIP के):** अपने GitHub रिपो के दाईं तरफ **Releases → `Shivalinga Android APK (Latest)`** खोलें और सीधे **`Shivalinga.apk`** डाउनलोड करें।
   - **दूसरा तरीका (Actions Artifact):** GitHub पर **Actions → Build Android APK** के लेटेस्ट रन के नीचे **Artifacts → `Shivalinga-Android-APK`** डाउनलोड करके अनज़िप करें।
4. डाउनलोड हुई **`Shivalinga.apk`** को Android फोन में खोलें और **"Install from unknown sources"** अनुमति देकर इंस्टॉल करें।

## 2) Play Store `.aab` (Optional)

अगर भविष्य में Play Store के लिए signed `.aab` चाहिए, तो GitHub repo में **Settings → Secrets and variables → Actions** में ये 4 secrets जोड़ दें:
- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
