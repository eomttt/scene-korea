import Link from "next/link";

export function SiteFooter() {
  return <footer className="site-footer">
    <div><Link href="/" className="wordmark">scene<span> / korea</span></Link><p>For the places you already know by heart.</p></div>
    <nav aria-label="Footer navigation"><Link href="/filming-locations">Filming locations by title</Link><Link href="/guides">Region & season guides</Link><Link href="/about">How we research our tours</Link><Link href="/request">Request a title or scene</Link><Link href="/privacy">Privacy</Link></nav>
    <p className="footer-note">Independent fan travel guides. Times are local estimates. Check current opening hours and access before visiting. Some travel booking links are affiliate links; we may earn a small commission at no extra cost to you.</p>
  </footer>;
}
