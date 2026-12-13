# Install Memorize on iPhone (Sideloadly)

iOS apps can only be built on macOS, so a free GitHub Actions Mac builds an unsigned `.ipa` for you. Sideloadly then signs it with your Apple ID and installs it.

## 1. Build the IPA (once, and after each code change)

1. Create a GitHub repository and push this project to it (branch `main` or `master`).
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<you>/memorize.git
   git push -u origin main
   ```
2. Open the repo's **Actions** tab. The **Build iOS IPA** workflow runs on every push. You can also start it with **Run workflow**.
3. When it finishes (about 5-10 minutes), open the run and download the **Memorize-ipa** artifact. Unzip it to get `Memorize.ipa`.

## 2. Install with Sideloadly

1. Install [Sideloadly](https://sideloadly.io) on your PC/Mac. On Windows, install iTunes and iCloud from apple.com, not the Microsoft Store.
2. Connect your iPhone by USB, unlock it, and tap **Trust**.
3. Open Sideloadly, drag `Memorize.ipa` into it, and choose your iPhone.
4. Enter your Apple ID and click **Start**. Enter the password when asked.
5. On the iPhone, go to **Settings → General → VPN & Device Management**, tap your Apple ID, and tap **Trust**.
6. On iOS 16 or later, enable **Settings → Privacy & Security → Developer Mode**. The phone restarts.
7. Open **Memorize** from the home screen.

## 3. Using the app

Tap the file input at the top and choose your `.txt` vocabulary files. Use the Files app or iCloud Drive to get them onto the phone. Each line has the format `kanji - romaji - meaning`. Progress and marks are saved on the device.

## Notes

- A free Apple ID signs the app for **7 days**. Re-run Sideloadly with the same IPA to refresh it. Your saved data is kept if the app is not deleted. A paid developer account lasts 1 year.
- A free Apple ID can have at most 3 sideloaded apps at once.
- To run the app in a browser instead, open `index.html`.
