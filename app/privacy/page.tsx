import type { Metadata } from "next";
import Link from "next/link";
import { getPageMetadata } from "@/common/utils/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Privacy: Saved Routes, Analytics & Requests | Scene Korea",
  description: "Read how Scene Korea uses browser storage, Cloudflare Web Analytics, travel affiliate links and optional scene requests, with information about external services.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return <article className="prose-page">
    <p className="eyebrow">Last updated 29 December 2026</p><h1>Privacy</h1>
    <h2>Browsing the collection</h2>
    <p>You can browse without an account. Search terms and filters appear in the page URL so you can return to the same results. They may be included in hosting request logs and in links you share.</p>
    <p>We do not request your location. External map, booking and reference links open the provider’s website, which has its own privacy policy.</p>
    <h2>Your saved routes</h2>
    <p>Bookmarks are stored in this browser’s local storage and are not sent to our server. You can remove them on the Saved page or clear this site’s browser data. They do not sync across browsers or devices.</p>
    <h2>Your place in the collection</h2>
    <p>The site stores your list position and filter combination in session storage for this tab’s browsing session. This lets you return to the same place after reading a story.</p>
    <p>We do not upload session-storage entries to our server. Search terms and filters can still appear in page URLs and hosting request logs, as described above.</p>
    <h2>Requests you send</h2>
    <p>When the request box is open, your title, scene description, optional episode, reference link and optional email are sent to our editorial team in Slack. We use them to review suggestions and follow up when needed. Requests are not published on the site.</p>
    <p>You do not have to provide your name or email. Avoid sending private information in scene descriptions or links. To ask about a request or its deletion, use the <Link href="/request">request form</Link> and identify the original title and submission date without repeating sensitive details.</p>
    <h2>Hosting and verification</h2>
    <p>The website may be hosted on Vercel or Cloudflare Workers. The host may process technical request information to serve pages and maintain security.</p>
    <p>On Vercel, BotID checks browser signals to help reject automated submissions. On Cloudflare Workers, Cloudflare Turnstile is required for the request form. When Turnstile is enabled, the verification token is checked on our server and is not sent to Slack.</p>
    <h2>Travel affiliate links</h2>
    <p>Story, title-guide and region-guide pages may include outbound links to active Travelpayouts partners — Airalo, Yesim, Klook and KKday — for Korea eSIM plans, hotels, tours and transport. The home page may also show a slim Korea eSIM strip with Airalo and Yesim. These are travel booking referrals only. Scene Korea remains an independent fan guide and is not affiliated with the dramas, films, studios, broadcasters or tourism organizations featured in the collection.</p>
    <p>When Travelpayouts Drive is enabled, a third-party script may set a referral cookie or similar technology so clicks on supported partner links can be attributed. Partners process any booking you make under their own privacy policies. You can disable the Drive script with environment configuration on our side; clearing site data in your browser removes cookies this site’s scripts have set.</p>
    <h2>Visitor analytics</h2>
    <p>On the production site we may use Cloudflare Web Analytics to understand page visits, referring websites, countries, devices and browsers. It provides aggregate visitor statistics without analytics cookies. The beacon loads only when a Cloudflare analytics token is configured.</p>
    <p>This integration does not send request form content or your saved routes. Read <a href="https://www.cloudflare.com/web-analytics/" target="_blank" rel="noopener noreferrer">how Cloudflare Web Analytics handles data</a>.</p>
    <h2>Fonts</h2>
    <p>Font files are served by this site; your browser does not contact Google Fonts to load them.</p>
  </article>;
}
