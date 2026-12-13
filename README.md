# Wivimo website and dashboard

The website for the Wivimo app, in English and Arabic, and the private dashboard that manages the app. Built with Next.js, hosted on Vercel, with Firebase project `wivimo-ef0e0` behind it. No Cloud Functions are used. The public pages have no cookies, analytics or third-party scripts.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Website

- Home and features text: `content/copy.ts`
- Privacy, support and contact text: `content/pages/`
- Colours: `app/themes.css`, copied from the app's `app_colors.dart`. Style names and the switcher: `lib/theme.ts`, `components/Appearance.tsx`
- App screens: `public/shots/<language>/<screen>-<style>-<mode>.webp`, one for each style in light and dark
- Google Play link: set `playUrl` in `lib/site.ts` once the app is live

Google Play links to `/privacy.html`, so keep that address working.

## Dashboard

`/admin` shows the messages sent from the app and the website, replies to them, sends notifications, and controls app updates, maintenance, announcements and features. Sign-in is with Google, and the server checks every request against `ADMIN_EMAILS`.

What the app must support for each part: [docs/app-integration.md](docs/app-integration.md).

### Settings

Set these in Vercel under Settings → Environment Variables, then redeploy. For local work, put them in `.env.local`, which git ignores.

| Name | Needed | Value |
| --- | --- | --- |
| `FIREBASE_SERVICE_ACCOUNT` | Yes | The whole JSON file from Firebase → Project settings → Service accounts → Generate new private key |
| `ADMIN_EMAILS` | Yes | Google addresses allowed in, separated by commas |
| `GMAIL_USER` | For email replies | The Gmail address replies come from |
| `GMAIL_APP_PASSWORD` | For email replies | An app password for that address, not its normal password |

The service account key gives full control of the Firebase project. Never commit it or put it in a name starting with `NEXT_PUBLIC_`.

In Firebase, under Authentication: turn on Google as a sign-in method, and add the site's domain to Settings → Authorized domains.

### Trying it with made-up data

Run the Auth and Firestore emulators, then start the site with `FIREBASE_AUTH_EMULATOR_HOST`, `FIRESTORE_EMULATOR_HOST`, `NEXT_PUBLIC_AUTH_EMULATOR` (a full URL), `NEXT_PUBLIC_FIRESTORE_HOST` (a full URL) and `ADMIN_EMAILS=admin@example.com`. The sign-in button then uses a demo account. Notifications and Remote Config have no emulator, so those two pages need the real project.

## Help

For help with the app, open an issue. Issues are public, so never post passwords.
