import { dramaRoutes, type DramaRoute } from "./drama-routes";

export type RegionGuide = {
  slug: string;
  title: string;
  eyebrow: string;
  intro: string;
  seoTitle: string;
  seoDescription: string;
  affiliateTourAreas: string[];
  match: (route: DramaRoute) => boolean;
};

const guideDefinitions: RegionGuide[] = [
  {
    slug: "jeju-k-drama-day-trips",
    title: "Jeju K-drama day-trip routes",
    eyebrow: "Island filming walks",
    intro:
      "Self-guided Jeju outings drawn from published Scene Korea routes. Each walk stays on one part of the island for a day or less—Hallim harbor, Seongsan and Gimnyeong, Samdal-ri’s east coast, or Jungmun—rather than circling the whole island in one go.",
    seoTitle: "Jeju K-Drama Day Trip Filming Routes | Scene Korea",
    seoDescription:
      "Plan Jeju filming-location day trips from When Life Gives You Tangerines, Welcome to Samdal-ri, Our Blues and more. Scene notes, maps and visiting tips.",
    affiliateTourAreas: ["Jeju"],
    match: (route) => /\bJeju\b/i.test(route.tourArea) || /\bSeongsan\b/i.test(route.tourArea) || /\bHallim\b/i.test(route.tourArea) || /\bJungmun\b/i.test(route.tourArea) || /\bPyoseon\b/i.test(route.tourArea),
  },
  {
    slug: "jeonju-gyeongju-heritage",
    title: "Jeonju & Gyeongju heritage filming guide",
    eyebrow: "Heritage cities",
    intro:
      "Walk hanok lanes, markets and ancient sites used on screen in Jeonju and Gyeongju. These routes stay inside one heritage city so you can combine palace stones, village roofs and food streets without a multi-city rush.",
    seoTitle: "Jeonju & Gyeongju Heritage Filming Locations | Scene Korea",
    seoDescription:
      "Filming-location walks in Jeonju Hanok Village and Gyeongju’s Cheomseongdae corridor, including Tastefully Yours and 20th Century Girl routes.",
    affiliateTourAreas: ["Jeonju", "Gyeongju"],
    match: (route) => /\bJeonju\b/i.test(route.tourArea) || /\bGyeongju\b/i.test(route.tourArea),
  },
  {
    slug: "cherry-blossom-autumn-walks",
    title: "Cherry blossom & autumn foliage filming walks",
    eyebrow: "Seasonal screen walks",
    intro:
      "Routes whose published stops sit in places visitors often time for spring blossoms or autumn color—island walks, fortress parks, mountain resorts and riverside paths. Seasonal bloom dates change every year; check local forecasts before you go.",
    seoTitle: "Cherry Blossom & Autumn Filming Walks in Korea | Scene Korea",
    seoDescription:
      "Self-guided filming routes suited to spring blossoms and autumn foliage, from Nami Island and Yongpyong to Yeouido, Jeju and fortress walks.",
    affiliateTourAreas: ["Korea"],
    match: (route) => {
      const hay = `${route.id} ${route.tourArea} ${route.course} ${route.hook} ${route.stops.map((stop) => stop.name).join(" ")}`.toLowerCase();
      return /nami|yongpyong|yeouido|naksan|hwaseong|cherry|blossom|autumn|foliage|gondola|fortress|hallim|seongsan|namsan|olympic|park path|canola|rapeseed/.test(hay);
    },
  },
];

export const regionGuides = guideDefinitions.map((guide) => ({
  ...guide,
  routes: dramaRoutes.filter(guide.match),
}));

export function getRegionGuide(slug: string) {
  return regionGuides.find((guide) => guide.slug === slug);
}
