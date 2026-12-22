import affiliates from "../data/affiliates.json";

export type AffiliatePartner = "klook" | "getyourguide" | "trip";

export type AffiliateLink = {
  partner: AffiliatePartner;
  label: string;
  description: string;
  href: string;
};

type AffiliatesConfig = {
  cities: Record<string, { label: string }>;
  tourAreaAliases: Record<string, string>;
  routeOverrides: Record<string, string>;
};

const config = affiliates as AffiliatesConfig;
const FALLBACK_CITY = "Korea";

/** Known destination keys, longest first so "Pyeongchang" wins over partial matches. */
const CITY_KEYS = Object.keys(config.cities).sort((a, b) => b.length - a.length);

export function getAffiliateCityLabel(cityKey: string) {
  return config.cities[cityKey]?.label ?? config.cities[FALLBACK_CITY]?.label ?? FALLBACK_CITY;
}

/**
 * Map a free-text tourArea (and optional route id) to a clean city key.
 * Resolution order: per-route override → exact tourArea alias → keyword match → Korea.
 */
export function resolveAffiliateCity(tourArea: string, routeId?: string) {
  if (routeId) {
    const override = config.routeOverrides[routeId];
    if (override && config.cities[override]) return override;
  }

  const alias = config.tourAreaAliases[tourArea];
  if (alias && config.cities[alias]) return alias;

  const normalized = tourArea.trim();
  for (const city of CITY_KEYS) {
    if (city === FALLBACK_CITY) continue;
    if (normalized === city || normalized.endsWith(`, ${city}`) || normalized.endsWith(` ${city}`)) {
      return city;
    }
    if (new RegExp(`\\b${city}\\b`, "i").test(normalized)) return city;
  }

  return FALLBACK_CITY;
}

/** For multi-route title guides: shared city when unanimous, otherwise Korea. */
export function resolveGuideAffiliateCity(tourAreas: string[]) {
  if (!tourAreas.length) return FALLBACK_CITY;
  const cities = tourAreas.map((area) => resolveAffiliateCity(area));
  const [firstCity] = cities;
  if (!firstCity) return FALLBACK_CITY;
  const unique = new Set(cities);
  return unique.size === 1 ? firstCity : FALLBACK_CITY;
}

function searchQuery(cityKey: string) {
  const label = getAffiliateCityLabel(cityKey);
  return label === FALLBACK_CITY ? "South Korea" : `${label}, South Korea`;
}

function buildKlookUrl(cityKey: string) {
  const query = encodeURIComponent(searchQuery(cityKey));
  return `https://www.klook.com/en-US/search/?query=${query}`;
}

function buildGetYourGuideUrl(cityKey: string) {
  const url = new URL("https://www.getyourguide.com/s/");
  url.searchParams.set("q", searchQuery(cityKey));
  const partnerId = process.env.NEXT_PUBLIC_GYG_PARTNER_ID?.trim();
  if (partnerId) url.searchParams.set("partner_id", partnerId);
  return url.toString();
}

function buildTripUrl(cityKey: string) {
  const query = encodeURIComponent(searchQuery(cityKey));
  return `https://www.trip.com/hotels/list?searchWord=${query}`;
}

export function getAffiliateLinks(cityKey: string): AffiliateLink[] {
  const city = config.cities[cityKey] ? cityKey : FALLBACK_CITY;
  const label = getAffiliateCityLabel(city);

  return [
    {
      partner: "klook",
      label: "Klook",
      description: `Tours, tickets & passes in ${label}`,
      href: buildKlookUrl(city),
    },
    {
      partner: "getyourguide",
      label: "GetYourGuide",
      description: `Guided tours & day trips in ${label}`,
      href: buildGetYourGuideUrl(city),
    },
    {
      partner: "trip",
      label: "Trip.com",
      description: `Hotels & trains in ${label}`,
      href: buildTripUrl(city),
    },
  ];
}

export function getAffiliateLinksForTourArea(tourArea: string, routeId?: string) {
  return getAffiliateLinks(resolveAffiliateCity(tourArea, routeId));
}
