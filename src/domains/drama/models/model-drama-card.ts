import type { OfficialClip } from "../utils/official-clips";
import type { RouteImage } from "../utils/route-images";

export type RouteSearchIndex = {
  searchText: string;
  compactTitles: string[];
};

export type DramaCardData = {
  id: string;
  title: string;
  course: string;
  tourArea: string;
  hook: string;
  duration: string;
  format: string;
  image: string;
  imageUrl: string;
  imageCaption: string;
  imagePosition: string;
  imageType: string;
  images: RouteImage[];
  officialClip?: OfficialClip;
  stopNames: string[];
};

export type DramaCollectionItem = DramaCardData & {
  category: string;
  maxHours: number;
  searchIndex: RouteSearchIndex;
};
