import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StructuredData } from "@/common/components/StructuredData";
import { getSiteUrl } from "@/common/utils/site-url";
import { TravelAffiliateBlock } from "@/domains/drama/components/TravelAffiliateBlock";
import { getRegionGuide, regionGuides } from "@/domains/drama/utils/region-guides";
import styles from "../../filming-locations/style.module.css";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return regionGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getRegionGuide((await params).slug);
  if (!guide) notFound();
  const path = `/guides/${guide.slug}`;
  return {
    title: { absolute: guide.seoTitle },
    description: guide.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      title: guide.seoTitle,
      description: guide.seoDescription,
      url: path,
      type: "website",
      siteName: "Scene Korea",
      images: [{ url: "/share-image", width: 1200, height: 630, alt: guide.title }],
    },
    twitter: { card: "summary_large_image", title: guide.seoTitle, description: guide.seoDescription, images: ["/share-image"] },
  };
}

export default async function RegionGuidePage({ params }: PageProps) {
  const guide = getRegionGuide((await params).slug);
  if (!guide) notFound();
  const pageUrl = `${getSiteUrl()}/guides/${guide.slug}`;

  return <article className={styles.page}>
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "CollectionPage", "@id": pageUrl,
      name: guide.title, description: guide.intro, url: pageUrl, inLanguage: "en",
      mainEntity: { "@id": `${pageUrl}#routes` },
    }} />
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Scene Korea", item: getSiteUrl() },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${getSiteUrl()}/guides` },
        { "@type": "ListItem", position: 3, name: guide.title, item: pageUrl },
      ],
    }} />
    <StructuredData data={{
      "@context": "https://schema.org", "@type": "ItemList", "@id": `${pageUrl}#routes`,
      name: guide.title, numberOfItems: guide.routes.length,
      itemListElement: guide.routes.map((route, index) => ({
        "@type": "ListItem", position: index + 1, name: `${route.title}: ${route.course}`, url: `${getSiteUrl()}/stories/${route.id}`,
      })),
    }} />
    <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
      <Link href="/">Scene Korea</Link><span aria-hidden="true">/</span>
      <Link href="/guides">Guides</Link><span aria-hidden="true">/</span>
      <span>{guide.title}</span>
    </nav>
    <header className={styles.heading}>
      <p className="eyebrow">{guide.eyebrow}</p>
      <h1>{guide.title}</h1>
      <p>{guide.intro}</p>
    </header>
    <section id="routes" aria-labelledby="routes-heading">
      <div className={styles.sectionHeading}>
        <h2 id="routes-heading">Routes in this guide</h2>
        <p>{guide.routes.length} {guide.routes.length === 1 ? "route" : "routes"}</p>
      </div>
      {guide.routes.length ? <div className={styles.routeList}>
        {guide.routes.map((route) => <article className={styles.route} key={route.id}>
          <h3><Link href={`/stories/${route.id}`}>{route.title}: {route.course}</Link></h3>
          <p>{route.hook}</p>
          <dl className={styles.routeFacts}>
            <div><dt>Area</dt><dd>{route.tourArea}</dd></div>
            <div><dt>Estimated time</dt><dd>{route.duration}</dd></div>
            <div><dt>Getting around</dt><dd>{route.transport}</dd></div>
            <div><dt>Stops</dt><dd>{route.stops.length}</dd></div>
          </dl>
          <p className={styles.note}>{route.visitNote}</p>
          <Link className="text-link" href={`/stories/${route.id}`}>Follow this route <span aria-hidden="true">→</span></Link>
        </article>)}
      </div> : <p className={styles.note}>No published routes match this guide yet.</p>}
    </section>
    <section className={styles.planning} aria-labelledby="planning-heading">
      <h2 id="planning-heading">How to use this guide</h2>
      <p>Pick one route for the day. Travel to the first stop is separate from the time shown on each card. Opening hours, island buses and seasonal bloom change often—recheck before you leave.</p>
      <Link className="text-link" href="/filming-locations">Browse filming locations by title <span aria-hidden="true">→</span></Link>
      <TravelAffiliateBlock tourAreas={guide.affiliateTourAreas} />
    </section>
  </article>;
}
