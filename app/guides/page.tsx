import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/common/components/StructuredData";
import { getSiteUrl } from "@/common/utils/site-url";
import { regionGuides } from "@/domains/drama/utils/region-guides";
import styles from "../filming-locations/style.module.css";

const pageTitle = "Region & Season Filming Guides in Korea";
const description = "Curated Scene Korea hubs for Jeju day trips, Jeonju and Gyeongju heritage walks, and routes that suit cherry blossom or autumn foliage travel.";

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description,
  alternates: { canonical: "/guides" },
  openGraph: {
    title: pageTitle,
    description,
    url: "/guides",
    type: "website",
    siteName: "Scene Korea",
    images: [{ url: "/share-image", width: 1200, height: 630, alt: "Scene Korea region and season guides" }],
  },
  twitter: { card: "summary_large_image", title: pageTitle, description, images: ["/share-image"] },
};

export default function GuidesIndexPage() {
  const pageUrl = `${getSiteUrl()}/guides`;

  return <article className={styles.page}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "CollectionPage", "@id": pageUrl,
      name: pageTitle, description, url: pageUrl, inLanguage: "en",
      mainEntity: { "@id": `${pageUrl}#guides` },
    }} />
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Scene Korea", item: getSiteUrl() },
        { "@type": "ListItem", position: 2, name: "Guides", item: pageUrl },
      ],
    }} />
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "ItemList", "@id": `${pageUrl}#guides`,
      name: "Region and season filming guides", numberOfItems: regionGuides.length,
      itemListElement: regionGuides.map((guide, index) => ({
        "@type": "ListItem", position: index + 1, name: guide.title, url: `${getSiteUrl()}/guides/${guide.slug}`,
      })),
    }} />
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <Link href="/">Scene Korea</Link><span aria-hidden="true">/</span><span>Guides</span>
    </nav>
    <header className={styles.heading}>
      <p className="eyebrow">Plan by place or season</p>
      <h1>Region and season filming guides</h1>
      <p>{description}</p>
    </header>
    <section aria-labelledby="guides-heading">
      <div className={styles.sectionHeading}>
        <h2 id="guides-heading">Browse guides</h2>
        <p>{regionGuides.length} guides</p>
      </div>
      <ul className={styles.titleList}>
        {regionGuides.map((guide) => <li key={guide.slug}>
          <Link className={styles.titleLink} href={`/guides/${guide.slug}`}>
            <h3>{guide.title}</h3>
            <span className={styles.linkDetail}>{guide.eyebrow}</span>
            <span className={styles.linkAction}>{guide.routes.length} {guide.routes.length === 1 ? "route" : "routes"} <span aria-hidden="true">→</span></span>
          </Link>
        </li>)}
      </ul>
    </section>
  </article>;
}
