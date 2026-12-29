import { ArrowUpRight } from "lucide-react";
import {
  getTravelEssentials,
  getTravelEssentialsForGuide,
  getTravelEssentialsForTourArea,
  type AffiliateCategory,
  type AffiliateLink,
} from "../../utils/affiliates";

type TravelEssentialsProps =
  | { tourArea: string; routeId?: string }
  | { tourAreas: string[] }
  | { cityKey: string };

function AffiliateAnchor({ link }: { link: AffiliateLink }) {
  return (
    <a
      href={link.href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      data-affiliate={link.partner}
    >
      <span className="travel-essentials-partner">{link.label}</span>
      <span className="travel-essentials-copy">{link.description}</span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </a>
  );
}

function EssentialsGrid({ categories }: { categories: AffiliateCategory[] }) {
  return (
    <aside className="travel-essentials" aria-labelledby="travel-essentials-heading">
      <div className="travel-essentials-header">
        <h2 id="travel-essentials-heading">Travel essentials</h2>
        <p className="travel-essentials-intro">eSIM, stays, tours and transport for this destination.</p>
      </div>
      <div className="travel-essentials-grid">
        {categories.map((category) => (
          <section key={category.id} className="travel-essentials-category" aria-labelledby={`travel-essentials-${category.id}`}>
            <h3 id={`travel-essentials-${category.id}`}>{category.title}</h3>
            <ul>
              {category.links.map((link) => (
                <li key={link.partner}>
                  <AffiliateAnchor link={link} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <p className="travel-essentials-disclosure">
        Affiliate links — we may earn a small commission at no extra cost to you.
      </p>
    </aside>
  );
}

function resolveCategories(props: TravelEssentialsProps) {
  if ("tourAreas" in props) return getTravelEssentialsForGuide(props.tourAreas);
  if ("cityKey" in props) return getTravelEssentials(props.cityKey);
  return getTravelEssentialsForTourArea(props.tourArea, props.routeId);
}

/** Three-category affiliate block for story, title-guide and region-guide pages. */
export function TravelEssentials(props: TravelEssentialsProps) {
  return <EssentialsGrid categories={resolveCategories(props)} />;
}

/** Slim home-page strip for Korea eSIM partners only. */
export function KoreaEsimStrip() {
  const categories = getTravelEssentials("Korea").filter((category) => category.id === "esim");
  const links = categories[0]?.links ?? [];

  return (
    <aside className="korea-esim-strip" aria-labelledby="korea-esim-heading">
      <div className="korea-esim-copy">
        <h2 id="korea-esim-heading">Korea eSIM</h2>
        <p>Get data before you land — install an eSIM and navigate filming stops on arrival.</p>
      </div>
      <ul className="korea-esim-links">
        {links.map((link) => (
          <li key={link.partner}>
            <AffiliateAnchor link={link} />
          </li>
        ))}
      </ul>
      <p className="korea-esim-disclosure">
        Affiliate links — we may earn a small commission at no extra cost to you.
      </p>
    </aside>
  );
}
