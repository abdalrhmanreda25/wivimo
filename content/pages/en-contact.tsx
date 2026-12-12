import Link from 'next/link';

export default function EnContact() {
  return (
    <>
<h1>Contact</h1>
<p className="soft">Questions, problems, privacy requests and router suggestions are all welcome.</p>
<h2>Email support</h2>
<p>Best for most questions, and for anything private.</p>
<p><a className="btn" href="mailto:abdalrhamanreda4@gmail.com?subject=Wivimo%20support">Email us</a></p>
<p><a href="mailto:abdalrhamanreda4@gmail.com?subject=Wivimo%20support">abdalrhamanreda4@gmail.com</a></p>
<h2>Report a problem publicly</h2>
<p>Open a request on GitHub. You need a free GitHub account, and <strong>everyone can see what you post</strong>.</p>
<p><a className="btn" href="https://github.com/abdalrhmanreda/wivimo-site/issues/new">Open a request</a></p>
<h2>What to include</h2>
<ul><li>Your phone model and Android or iOS version</li><li>The Wivimo version, shown in Settings</li><li>Your router's brand and model</li><li>What you did and what happened</li></ul>
<div className="card"><p><strong>Never send passwords.</strong> We will never ask for your Wi-Fi or router password. Hide network names and device addresses in screenshots.</p></div>
<p>Many problems are already answered on the <Link href="/support">support page</Link>.</p>
    </>
  );
}
