import Link from 'next/link';

export default function EnPrivacy() {
  return (
    <>
<h1>Privacy policy</h1>
<p className="soft">For the Wivimo app (Wivimo - Wi-Fi Guard). Effective 14 December 2026.</p>
<div className="card"><p><strong>In short:</strong> Wivimo has no accounts, ads or analytics. The developer does not receive your router password, your device list or your location. The app keeps its data on your phone and connects directly to your router.</p></div>
<h2>What the app keeps on your phone</h2>
<ul>
<li><strong>Router sign-in:</strong> the router type, address, admin username and security certificate fingerprint. The admin password is stored encrypted, using your phone's secure storage.</li>
<li><strong>Devices on your network:</strong> names, IP addresses, hardware (MAC) addresses where available, and when each device was first and last seen.</li>
<li><strong>Your choices:</strong> names you give devices, blocked devices, bedtimes, app style and language.</li>
<li><strong>Connection history:</strong> router restarts and internet outages, used for the daily report.</li>
<li><strong>Messages to us:</strong> the latest 20 messages you sent from the app, and our replies.</li>
</ul>
<h2>What the app connects to</h2>
<ul>
<li><strong>Your router and home network:</strong> to sign in, find devices and make the changes you ask for. Your admin password is sent only to your router. Some routers do not support encrypted connections, so on those the sign-in travels unencrypted inside your home network.</li>
<li><strong>Cloudflare:</strong> the speed test exchanges test data with Cloudflare's speed servers, and the ping tools contact Cloudflare's 1.1.1.1 address. Like any internet service, Cloudflare can see your public IP address. See <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>.</li>
<li><strong>A test address, only when you tap “Check this phone”:</strong> Kids protection looks up nudity.testcategory.com, an address kept by Cloudflare for testing filters. No adult site is opened, and we don't receive the result. The same check on this website also contacts cloudflare.com.</li>
<li><strong>Google Firebase, for app settings:</strong> each time it opens, the app asks Firebase Remote Config about new versions, announcements and features that are switched off. Google receives an ID for this installation of the app and basic details such as the app version, your phone's language and your IP address.</li>
<li><strong>Google Firebase, for notifications, only if you turn them on (Android):</strong> we send news and tips through Firebase Cloud Messaging. It uses the same kind of ID and details, and the language you use in the app. We do not receive your router password, device list or location through Firebase. See <a href="https://firebase.google.com/support/privacy">Firebase's privacy information</a>.</li>
<li><strong>This website, only if you sent us a message from the app:</strong> the app asks it for our replies, using the random ID of each message.</li>
<li><strong>Addresses you enter:</strong> ping, traceroute and DNS lookup contact the address you type, or your DNS provider.</li>
</ul>
<h2>Permissions</h2>
<ul>
<li><strong>Location and nearby Wi-Fi devices (Android):</strong> Android requires these before an app can read Wi-Fi names or scan nearby networks. Wivimo uses them only for its Wi-Fi tools, while you are using the app. It does not work out, store or send your location.</li>
<li><strong>Notifications (Android):</strong> asked for only when you choose to turn notifications on.</li>
<li><strong>Local network (iPhone and iPad):</strong> used to reach your router and find devices on your network.</li>
</ul>
<p>You can refuse or remove a permission in your phone's settings. The tools that need it will stop working, and the rest of the app will still work.</p>
<h2>Sharing</h2>
<p>We do not sell your information or share it with advertisers. The only connections the app makes are the ones described above.</p>
<h2>Phone backups</h2>
<p>If backup is turned on, your phone may include the app's saved data in your own Google or Apple backup. Google or Apple manages that backup, and we cannot access it.</p>
<h2>Keeping and deleting your data</h2>
<p>The data stays on your phone until you delete it:</p>
<ul>
<li>In Wivimo, open <strong>Settings</strong>, tap <strong>Change router</strong> and confirm. This deletes the saved router sign-in, device history, device names, bedtimes and outage history from the phone.</li>
<li>To stop notifications, turn them off in <strong>Settings</strong>. This unregisters your phone from Firebase Cloud Messaging.</li>
<li>Messages and replies stay when you change the router. Clearing the app's data or uninstalling it removes them from the phone.</li>
<li>Uninstalling the app removes its remaining data. On iPhone, use <strong>Change router</strong> first, because iOS can keep saved passwords after an app is removed.</li>
</ul>
<p>Changes already made on your router, such as blocked devices, stay there until you change them on the router. The only thing we hold is what you send us, described under “If you contact us”.</p>
<h2>Children</h2>
<p>Wivimo is meant for the adult who manages the home network. It is not directed at children, and we do not knowingly collect information from them.</p>
<h2>If you contact us</h2>
<p>If you write to us, we receive what you send and use it only to reply and fix problems. Messages sent from the app or from the form on this website are stored in Google Cloud Firestore, together with your language and, from the app, its version, your phone type and your router model. Your email is optional. Replies to messages from the app are stored with the message and appear in the app. To have a message deleted, email us. Messages posted on GitHub are public. Never send passwords.</p>
<h2>This website</h2>
<p>These pages do not use cookies or analytics. If you pick a colour style, your browser remembers it on your device. They are hosted on Vercel, and Vercel may log visitors' IP addresses for security. See <a href="https://vercel.com/legal/privacy-notice">Vercel's privacy notice</a>.</p>
<h2>Changes</h2>
<p>If this policy changes, we will update this page and the date at the top.</p>
<h2>Questions</h2>
<p>Email <a href="mailto:abdalrhamanreda4@gmail.com?subject=Wivimo%20privacy">abdalrhamanreda4@gmail.com</a> or see the <Link href="/contact">contact page</Link>.</p>
    </>
  );
}
