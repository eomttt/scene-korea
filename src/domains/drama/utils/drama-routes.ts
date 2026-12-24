import content from "../data/routes.json";
import approvedImages from "../data/approved-images.json";
import { getOfficialClip } from "./official-clips";
import { normalizeRouteImages } from "./route-images";

const approvedImageByRoute = new Map(approvedImages.map((image) => [image.routeId, image]));

export const dramaRoutes = content.routes.map((route) => {
  const approved = approvedImageByRoute.get(route.id);
  const images = normalizeRouteImages(approved);
  const primary = images[0];
  const officialClip = getOfficialClip(route.id);

  // Keep unreviewed historical images out of cards, pages and search metadata.
  // Official clips are a separate optional slide 1 — they never replace licensed photos.
  return {
    ...route,
    image: primary?.image ?? "",
    imageType: primary?.imageType ?? "Itinerary",
    imageCaption: primary?.imageCaption ?? "",
    imagePosition: primary?.imagePosition ?? "center",
    imageSource: primary?.imageSource ?? "",
    credit: primary?.credit ?? "",
    imageLicense: primary?.imageLicense ?? "",
    imageLicenseUrl: primary?.imageLicenseUrl ?? "",
    imageChanges: primary?.imageChanges ?? "",
    images,
    officialClip,
    placeImage: "",
    placeCaption: "",
  };
});
export type DramaRoute = (typeof dramaRoutes)[number];
export const researchDate = content.checkedAt;

export function getDramaRoute(id: string) {
  return dramaRoutes.find((route) => route.id === id);
}
