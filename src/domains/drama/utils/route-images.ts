export type RouteImage = {
  image: string;
  imageType: string;
  imageCaption: string;
  imagePosition: string;
  imageSource: string;
  credit: string;
  imageLicense: string;
  imageLicenseUrl: string;
  imageChanges: string;
};

type ApprovedImageRecord = {
  routeId: string;
  image: string;
  imageType?: string;
  imageCaption?: string;
  imagePosition?: string;
  imageSource?: string;
  credit?: string;
  imageLicense?: string;
  imageLicenseUrl?: string;
  imageChanges?: string;
  images?: Array<{
    image: string;
    imageType?: string;
    imageCaption?: string;
    imagePosition?: string;
    imageSource?: string;
    credit?: string;
    imageLicense?: string;
    imageLicenseUrl?: string;
    imageChanges?: string;
  }>;
};

function asRouteImage(entry: {
  image: string;
  imageType?: string;
  imageCaption?: string;
  imagePosition?: string;
  imageSource?: string;
  credit?: string;
  imageLicense?: string;
  imageLicenseUrl?: string;
  imageChanges?: string;
}): RouteImage {
  return {
    image: entry.image,
    imageType: entry.imageType ?? "Itinerary",
    imageCaption: entry.imageCaption ?? "",
    imagePosition: entry.imagePosition ?? "center",
    imageSource: entry.imageSource ?? "",
    credit: entry.credit ?? "",
    imageLicense: entry.imageLicense ?? "",
    imageLicenseUrl: entry.imageLicenseUrl ?? "",
    imageChanges: entry.imageChanges ?? "",
  };
}

/** Normalize legacy single-image rows and multi-image galleries into an ordered list (1–5). */
export function normalizeRouteImages(approved: ApprovedImageRecord | undefined): RouteImage[] {
  if (!approved) return [];
  if (approved.images?.length) {
    return approved.images.slice(0, 5).map(asRouteImage).filter((image) => image.image);
  }
  if (!approved.image) return [];
  return [asRouteImage(approved)];
}
