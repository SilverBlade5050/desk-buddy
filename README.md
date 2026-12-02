# Desk Buddy

An offline web app for your Desk Buddy. It saves its settings in your phone or computer's browser storage and works with no internet after the first visit.

## Put it online with GitHub Pages (free)
1. Sign in at github.com. Press **+** then **New repository**. Name it `desk-buddy`, choose **Public**, press **Create repository**.
2. On the new page press **uploading an existing file**. Drag in everything from this folder: `index.html`, `sw.js`, `manifest.webmanifest`, all the `icon-*` and `favicon*` files, and the `vendor` and `windows` folders. Press **Commit changes**.
3. Press **Add file** then **Create new file**. In the name box type `.github/workflows/build-windows.yml`, paste the contents of that file from this folder, and press **Commit changes**.
4. Open **Settings**, then **Pages**. Under Source choose **Deploy from a branch**, branch **main**, folder **/ (root)**, press **Save**.
5. Wait about two minutes and refresh. Your address appears at the top: `https://YOUR-NAME.github.io/desk-buddy/`

## Install on a phone
- Android: open the address in Chrome, tap the three dots, then **Install app**.
- iPhone: open it in Safari, tap Share, then **Add to Home Screen**.
Open it once while online. After that it works with Wi-Fi and mobile data off.
Settings, the remembered device and your choices stay on the phone. Clearing the browser's site data erases them.

## Windows program
- Easiest: on GitHub open the **Actions** tab, choose **Build Windows app**, press **Run workflow**, wait a few minutes, then download **Desk-Buddy-Windows** at the bottom of the run. Unzip it and run the installer.
- Or use the ready-made `Desk Buddy.exe` folder if you were given one. Unzip it and double-click `Desk Buddy.exe`.

## Updating
Edit `index.html` on GitHub (pencil icon), then open `sw.js` and raise the number in `deskbuddy-v3` (for example to `v4`). Commit. Phones refresh the next time they are online.
Copyright (c) 2026 SilverBlade5050. All Rights Reserved
This code is publicly visible for viewing only. You may not copy, modify, distribute, or use this code without explicit written permission from the author.
