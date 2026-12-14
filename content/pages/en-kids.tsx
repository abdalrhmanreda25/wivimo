import Link from 'next/link';
import { FilterCheck } from '@/components/FilterCheck';

export default function EnKids() {
  return (
    <>
<h1>Kids protection</h1>
<p className="soft">See if adult sites are blocked on a phone, and how to block them. Open this page on your child&apos;s phone.</p>
<FilterCheck lang="en" />
<h2>Android phone</h2>
<p>Do all three steps on your child&apos;s phone. The first blocks the sites. The other two stop a VPN app from getting around it.</p>
<ol>
<li><strong>Turn on the filter.</strong> Open Settings and search for &quot;Private DNS&quot;. Choose the provider hostname option, enter <bdi className="whole"><strong>family.cloudflare-dns.com</strong></bdi> and save. It works on Wi-Fi and mobile data.</li>
<li><strong>Approve every new app.</strong> Install Google Family Link on your own phone and add your child. Open Controls, then Google Play, and require approval for &quot;All content&quot;.</li>
<li><strong>Delete VPN apps</strong> that are already on the phone.</li>
</ol>
<h2>iPhone or iPad</h2>
<ol>
<li><strong>Block adult websites.</strong> Open Settings, then Screen Time, then Content &amp; Privacy Restrictions. Turn it on. Under Web Content, choose &quot;Limit Adult Websites&quot;.</li>
<li><strong>Stop new apps.</strong> In the same place, open iTunes &amp; App Store Purchases and set Installing Apps to &quot;Don&apos;t Allow&quot;. Set a Screen Time passcode your child doesn&apos;t know.</li>
<li><strong>Delete VPN apps</strong> that are already on the phone.</li>
</ol>
<h2>All devices on your Wi-Fi</h2>
<p>Open your router&apos;s settings page and find DNS, often under LAN or DHCP. Write down the current addresses, then enter <bdi>1.1.1.3</bdi> and <bdi>1.0.0.3</bdi>. Not sure? Ask whoever set up your internet.</p>
<h2>Good to know</h2>
<ul>
<li>A VPN hides everything from your router, so no router setting can stop it. That is why the steps are on your child&apos;s phone.</li>
<li>No filter catches everything, and a child who knows the settings can turn it off. Check again from time to time, and talk with your child about it.</li>
<li>With a ZTE H188A, Wivimo can pause the internet on one device. That stops everything on your Wi-Fi, but not mobile data.</li>
</ul>
<p>The filter is <a href="https://one.one.one.one/family/">1.1.1.1 for Families</a>, a free service from Cloudflare. Once it is on, Cloudflare answers the phone&apos;s website lookups. Wivimo is not affiliated with Cloudflare, Google or Apple.</p>
<h2>Official help</h2>
<ul>
<li><a href="https://developers.cloudflare.com/1.1.1.1/setup/android/">Cloudflare: set up the filter on Android</a></li>
<li><a href="https://support.google.com/families/answer/7039872">Google: approve your child&apos;s downloads</a></li>
<li><a href="https://support.apple.com/en-us/105121">Apple: parental controls on iPhone and iPad</a></li>
</ul>
<p><Link className="btn" href="/contact">Contact us</Link></p>
    </>
  );
}
