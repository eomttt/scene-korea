import affiliates from "../data/affiliates.json";

/** Brand/tracking keys used in `data-affiliate`. */
export type AffiliatePartner =
  | "airalo"
  | "yesim"
  | "klook-hotels"
  | "klook-tours"
  | "klook-transport"
  | "kkday";

export type AffiliateLink = {
  partner: AffiliatePartner;
  label: string;
  description: string;
  href: string;
};

export type AffiliateCategoryId = "esim" | "hotels" | "tours-transport";

export type AffiliateCategory = {
  id: AffiliateCategoryId;
  title: string;
  links: AffiliateLink[];
};

type KlookHotelCity = {
  id: number;
  slug: string;
};

type AffiliatesConfig = {
  cities: Record<string, { label: string }>;
  tourAreaAliases: Record<string, string>;
  routeOverrides: Record<string, string>;
  klookHotelCities?: Record<string, KlookHotelCity>;
};

const config = affiliates as AffiliatesConfig;
const FALLBACK_CITY = "Korea";

const AIRALO_KOREA_ESIM = "https://www.airalo.com/south-korea-esim";
const YESIM_KOREA_ESIM = "https://yesim.app/country/south-korea/";

/** Known destination keys, longest first so "Pyeongchang" wins over partial matches. */
const CITY_KEYS = Object.keys(config.cities).sort((a, b) => b.length - a.length);

/** Capitals / gateway cities that suit airport rail and transit-card links. */
const SEOUL_METRO_TRANSPORT = new Set(["Seoul", "Incheon", "Suwon", "Gwacheon"]);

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

function buildKlookSearchUrl(query: string) {
  return `https://www.klook.com/en-US/search/?query=${encodeURIComponent(query)}`;
}

function buildKlookHotelsUrl(cityKey: string) {
  const hotelCity = config.klookHotelCities?.[cityKey];
  if (hotelCity) {
    return `https://www.klook.com/en-US/hotels/city/${hotelCity.id}-${hotelCity.slug}-hotels/`;
  }
  return buildKlookSearchUrl(`${searchQuery(cityKey)} hotels`);
}

function buildKlookToursUrl(cityKey: string) {
  return buildKlookSearchUrl(searchQuery(cityKey));
}

function transportSearchQuery(cityKey: string) {
  if (cityKey === "Jeju") return "Jeju car rental airport transfer";
  if (SEOUL_METRO_TRANSPORT.has(cityKey)) return "Seoul AREX T-money transit card";
  if (cityKey === FALLBACK_CITY) return "South Korea train day tour";
  return `${getAffiliateCityLabel(cityKey)} train day tour`;
}

function transportDescription(cityKey: string) {
  if (cityKey === "Jeju") return "Car rental & airport transfers on Jeju";
  if (SEOUL_METRO_TRANSPORT.has(cityKey)) return "Airport rail & transit cards for Seoul";
  if (cityKey === FALLBACK_CITY) return "Trains & day tours across Korea";
  return `Trains & day tours in ${getAffiliateCityLabel(cityKey)}`;
}

function buildKlookTransportUrl(cityKey: string) {
  return buildKlookSearchUrl(transportSearchQuery(cityKey));
}

function buildKKdayUrl(cityKey: string) {
  const label = getAffiliateCityLabel(cityKey);
  const keyword = label === FALLBACK_CITY ? "South Korea" : label;
  return `https://www.kkday.com/en-us/product/productlist/${encodeURIComponent(keyword)}`;
}

/** Fixed Korea eSIM partner links for the home strip and Travel Essentials. */
export function getEsimAffiliateLinks(): AffiliateLink[] {
  return [
    {
      partner: "airalo",
      label: "Airalo",
      description: "South Korea eSIM plans",
      href: AIRALO_KOREA_ESIM,
    },
    {
      partner: "yesim",
      label: "Yesim",
      description: "South Korea eSIM plans",
      href: YESIM_KOREA_ESIM,
    },
  ];
}

/** Three-category affiliate groups for a resolved city key. */
export function getTravelEssentials(cityKey: string): AffiliateCategory[] {
  const city = config.cities[cityKey] ? cityKey : FALLBACK_CITY;
  const label = getAffiliateCityLabel(city);

  return [
    {
      id: "esim",
      title: "Korea eSIM",
      links: getEsimAffiliateLinks(),
    },
    {
      id: "hotels",
      title: `Hotels in ${label}`,
      links: [
        {
          partner: "klook-hotels",
          label: "Klook Hotels",
          description: `Stays in ${label}`,
          href: buildKlookHotelsUrl(city),
        },
      ],
    },
    {
      id: "tours-transport",
      title: "Tours & Transport",
      links: [
        {
          partner: "klook-tours",
          label: "Klook",
          description: `Tours, tickets & passes in ${label}`,
          href: buildKlookToursUrl(city),
        },
        {
          partner: "klook-transport",
          label: "Klook",
          description: transportDescription(city),
          href: buildKlookTransportUrl(city),
        },
        {
          partner: "kkday",
          label: "KKday",
          description: `Tours & tickets in ${label}`,
          href: buildKKdayUrl(city),
        },
      ],
    },
  ];
}

export function getTravelEssentialsForTourArea(tourArea: string, routeId?: string) {
  return getTravelEssentials(resolveAffiliateCity(tourArea, routeId));
}

export function getTravelEssentialsForGuide(tourAreas: string[]) {
  return getTravelEssentials(resolveGuideAffiliateCity(tourAreas));
}

/** Flat list of every outbound affiliate link for a city (tests and disclosures). */
export function getAffiliateLinks(cityKey: string): AffiliateLink[] {
  return getTravelEssentials(cityKey).flatMap((category) => category.links);
}

export function getAffiliateLinksForTourArea(tourArea: string, routeId?: string) {
  return getAffiliateLinks(resolveAffiliateCity(tourArea, routeId));
}
