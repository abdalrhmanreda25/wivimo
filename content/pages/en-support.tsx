import Link from 'next/link';

export default function EnSupport() {
  return (
    <>
<h1>Support</h1>
<p className="soft">Setup help and answers to common problems.</p>
<h2>Get started</h2>
<ol><li>Connect your phone to your home Wi-Fi.</li><li>Open Wivimo and let it look for your router, or choose the router type yourself.</li><li>Enter the admin password for the router's settings page. It is often on a sticker under the router and may differ from your Wi-Fi password.</li></ol>
<h2>Supported routers</h2>
<ul><li><strong>ZTE H188A:</strong> full control</li><li><strong>OpenWrt and MikroTik RouterOS 7:</strong> Wi-Fi and device controls in beta</li><li><strong>Other routers, including TP-Link and Huawei:</strong> device scan, speed test and network tools only</li></ul>
<h2>Common problems</h2>
<details><summary>Wivimo can't find my router</summary><p>Check that the phone is on your home Wi-Fi and turn off any VPN. Then tap <strong>Detect again</strong>, or pick the router type and enter its address, often 192.168.1.1.</p></details>
<details><summary>The router password is refused</summary><p>Use the admin password for the router's settings page, not the Wi-Fi password. Too many wrong attempts can lock the router for a short time, so wait before trying again. If somebody else is signed in to the router, ask them to sign out.</p></details>
<details><summary>I can't block devices or change Wi-Fi settings</summary><p>These controls need a supported router. On other routers, use the router's own settings page.</p></details>
<details><summary>An approved or blocked phone isn't recognised</summary><p>Many phones use a private Wi-Fi address that can change. On that phone, open the settings for your Wi-Fi network and turn off the private or random address. Then approve or block it again.</p></details>
<details><summary>Why does Android ask for location?</summary><p>Android requires it before an app can read Wi-Fi names or scan nearby networks. Wivimo does not store or send your location. The <Link href="/privacy">privacy policy</Link> has the details.</p></details>
<details><summary>My phone was disconnected after a change</summary><p>Changing the Wi-Fi name or password disconnects every device. Join the network again with the new details. A router restart takes about 2 minutes.</p></details>
<details><summary>How do I delete my saved data?</summary><p>Open <strong>Settings</strong>, tap <strong>Change router</strong> and confirm.</p></details>
<h2>Still need help?</h2>
<p><Link className="btn" href="/contact">Contact us</Link></p>
    </>
  );
}
