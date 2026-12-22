import { ArrowUpRight } from "lucide-react";
import {
  getAffiliateLinks,
  getAffiliateLinksForTourArea,
  resolveGuideAffiliateCity,
  type AffiliateLink,
} from "../../utils/affiliates";

type TravelAffiliateBlockProps =
  | { tourArea: string; routeId?: string; tourAreas?: never }
  | { tourAreas: string[]; tourArea?: never; routeId?: never };

function AffiliateList({ links }: { links: AffiliateLink[] }) {
  return (
    <aside className="travel-affiliates" aria-labelledby="travel-affiliates-heading">
      <h3 id="travel-affiliates-heading">Plan the rest of the trip</h3>
      <p className="travel-affiliates-intro">Experiences, guided days and stays near this route.</p>
      <ul>
        {links.map((link) => (
          <li key={link.partner}>
            <a
              href={link.href}
              target="_blank"
              rel="sponsored noopener noreferrer"
              data-affiliate={link.partner}
            >
              <span className="travel-affiliates-partner">{link.label}</span>
              <span className="travel-affiliates-copy">{link.description}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
      <p className="travel-affiliates-disclosure">
        Affiliate links — we may earn a small commission at no extra cost to you.
      </p>
    </aside>
  );
}

/** Editorial partner links for a story route or title-guide destination. */
export function TravelAffiliateBlock(props: TravelAffiliateBlockProps) {
  const links =
    "tourAreas" in props && props.tourAreas
      ? getAffiliateLinks(resolveGuideAffiliateCity(props.tourAreas))
      : getAffiliateLinksForTourArea(props.tourArea, props.routeId);

  return <AffiliateList links={links} />;
}
