# سرجة الأمانة — QR Menu App

## Two separate apps, on purpose
- **index.html** — the public app: landing (QR/linktree) page + the menu, merged into one file with instant in-page navigation (`index.html` = landing, `index.html#menu` = the price list). This is what customers see.
- **admin.html** — a completely separate, self-contained app with the login and the editing tools. It has no connection to index.html other than both reading/writing the same Google Sheet.

They're split deliberately: index.html is downloaded by every visitor, so it must never contain your admin password or the editing code. admin.html carries that, so only you should ever open it — it can be hosted on a different path, folder, or even a different domain than the public site if you want extra separation, and neither file needs the other sitting next to it to work.

## 1. Fill in the real links (index.html)
Open **index.html**, find the `CONFIG` object near the top of the `<script>` section, and fill in:
- `WHATSAPP` — your WhatsApp number, e.g. `https://wa.me/201xxxxxxxxx`
- `FACEBOOK` — your Facebook page URL
- `INSTAPAY` — your InstaPay payment link or handle

## 2. The Google Sheet connection
Both files already point at your live Google Sheet:
- `CONFIG.CSV_URL` and `CONFIG.SHEET_API_URL` in index.html — the menu reads from whichever answers first.
- `CONFIG.SHEET_API_URL` in admin.html — used to read and write the sheet.

If you ever redeploy the Apps Script and get a new URL, update `SHEET_API_URL` in BOTH files.

## 3. Admin password (admin.html only)
Change `ADMIN_PASSWORD` near the top of **admin.html** (currently `amana2026`) to something only you know. It's a simple client-side gate — fine for keeping casual visitors out, not real security, so don't rely on it to protect anything sensitive.

## 4. Linking admin → menu
In **admin.html**, `CONFIG.PUBLIC_MENU_URL` controls where the "عرض القائمة" link goes. It defaults to `index.html#menu` (works if both files happen to be hosted under the same path). If you host admin.html somewhere else, change this to the full public URL, e.g. `https://yourdomain.com/#menu`.

## 5. Host it
- **index.html** → host wherever your QR code should point. Push it (optionally with `apps-script-backend.gs`'s folder) to GitHub Pages, any static host, etc.
- **admin.html** → host it too, but you don't need to publicize that URL or link to it from anywhere public. Bookmark it for yourself. You could even put it in a different repo/path than index.html — they're fully independent.

## Files
- `index.html` — public app (landing + menu)
- `admin.html` — private admin app
- `apps-script-backend.gs` — Google Apps Script code for the Sheet backend (setup is unchanged from before: Extensions > Apps Script > paste this > Deploy as Web App > access "Anyone")
- `sarjet-menu-data.csv` — a plain copy of the full menu, handy for re-importing into the sheet if ever needed
