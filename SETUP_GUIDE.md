# Dawnfall: Crown of Realms v18 — Online App Setup Guide

You can set up **both** the installable cross-platform App (Android, iPhone, iPad, PC) **and** a downloadable Android `.apk` completely free in about **5 minutes** — even straight from Chrome on your phone!

---

## Step 1: Create Your Free Cloud Multiplayer Server (Firebase — 2 mins)

Firebase's free Spark plan requires **no credit card** and allows up to **100 live players** and **10 GB/month** of traffic — more than enough for you and your friends worldwide.

1. Open [console.firebase.google.com](https://console.firebase.google.com) and sign in with Google.
2. Tap **Create a project** → name it `dawnfall-friends` → disable Google Analytics (optional) → **Create project**.
3. In the left menu, open **Build → Realtime Database** → tap **Create Database**.
4. Choose any region (e.g. Singapore, Europe, or US) → pick **Start in test mode** → **Enable**.
5. Copy the database URL shown at the top of the Data tab — it looks like:
   ```
   https://dawnfall-friends-default-rtdb.firebaseio.com
   ```
6. Open the **Rules** tab, paste the contents of `firebase-rules.json` from this folder, and tap **Publish**:
   ```json
   {
     "rules": {
       "dawnfall_rooms": {
         "$roomId": {
           ".read": true,
           ".write": true,
           ".validate": "$roomId.length >= 4 && $roomId.length <= 12"
         }
       }
     }
   }
   ```
7. Open `config.js` in this folder and paste your URL inside the quotes:
   ```js
   window.DAWNFALL_CONFIG = {
     firebaseDatabaseURL: "https://dawnfall-friends-default-rtdb.firebaseio.com"
   };
   ```
   *(Tip: Even if you leave `config.js` blank, you can paste the URL inside the app under **Online Multiplayer → Connect Free Firebase Cloud** and share a 1-tap invite link with friends!)*

---

## Step 2: Publish Your Installable App on GitHub Pages (2 mins)

1. Go to [github.com](https://github.com) and create a free repository (e.g., `dawnfall-online`, set to **Public** so GitHub Pages is free).
2. Upload **all files and folders** from inside `Dawnfall_App_v18_Online/` (including `index.html`, `config.js`, `manifest.json`, `sw.js`, `icons/`, `package.json`, `capacitor.config.json`, `scripts/`, and `.github/`).
3. Go to **Settings → Pages**:
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`** → tap **Save**.
4. Wait ~60 seconds. GitHub will show your live app URL:
   ```
   https://YOUR-USERNAME.github.io/dawnfall-online/
   ```

### How You & Your Friends Install the App
* **Android (Chrome):** Open the link → tap **Install Dawnfall App** on the title screen (or Chrome menu `⋮` → **Add to Home screen / Install app**).
* **iPhone / iPad (Safari):** Open the link → tap **Share** → **Add to Home Screen**.
* **PC / Mac (Chrome / Edge):** Open the link → click the install icon in the address bar.

---

## Step 3 (Optional): Download a Real Android `.apk` File (Auto-Built in Cloud!)

Every time you push files to your GitHub repo, `.github/workflows/build-apk.yml` automatically compiles an Android `.apk` for you — **no PC or Android Studio needed**:

1. Open your GitHub repository → tap the **Actions** tab.
2. Tap **Build Dawnfall Android APK** (if it hasn't run yet, tap **Run workflow**).
3. Wait ~3–4 minutes for the green checkmark `✓`.
4. Scroll down to **Artifacts** and download **`Dawnfall-v18-Online-Android-APK`** (unzip it to get `app-debug.apk`, which you can send directly to Android friends on WhatsApp or Telegram).

---

## Playing Online & Using the Dev Panel

* **Host a Campaign:** Tap **🌐 Online Multiplayer** → set your Realm Name, Biome & Banner → **👑 Host New Online Room**.
* **Invite Friends Worldwide:** Tap **🔗 Copy Full Invite Link & Code** and send it to friends in any country. When they tap it, their app connects straight to your room!
* **Play Live or Across Timezones:** Rooms live in Firebase 24/7. You can chat live and play turns back-to-back, OR close the app and take your next season hours later — everything auto-syncs when you reopen your save slot.
* **Dev Panel Room Permissions:** In the Lobby (or **Menu → Campaign**), the Host chooses:
  * **🛠 All Friends (Default):** Everyone in the room can use the Dev Panel freely (Dev actions are announced in Diplomatic Chat for fun!).
  * **👑 Host Only:** Only the Host can open the Dev Panel.
  * **⚔ Fair Play:** Dev Panel is locked for competitive matches.
* **Opening Dev Panel:** Tap the top-right **Season Chip 5 times**, tap **Open Dev Panel** inside **Menu → Realm**, or press **`Ctrl + Shift + D`** on PC.
