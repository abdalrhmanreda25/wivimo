# Wivimo website

The website for the Wivimo app, in English and Arabic: home, features, support, contact and privacy policy. Built with Next.js and exported as static files, hosted on Vercel. It uses no cookies, analytics or third-party scripts.

```bash
npm install
npm run dev     # http://localhost:3000/wivimo-site
npm run build   # writes the site to out/
```

- Home and features text: `content/copy.ts`
- Privacy, support and contact text: `content/pages/`
- Colours: `app/themes.css`, copied from the app's `app_colors.dart`. Style names and the switcher: `lib/theme.ts`, `components/Appearance.tsx`
- App screens: `public/shots/<language>/<screen>-<style>-<mode>.webp`, one for each style in light and dark
- Google Play link: set `playUrl` in `lib/site.ts` once the app is live

Google Play links to `/privacy.html`, so keep that address working.

For help with the app, open an issue. Issues are public, so never post passwords.
