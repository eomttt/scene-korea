import officialClips from "../data/official-clips.json";

export type OfficialClipType = "scene" | "teaser" | "trailer";

export type OfficialClip = {
  videoId: string;
  watchUrl: string;
  thumbnailUrl: string;
  channelName: string;
  channelUrl: string;
  title: string;
  clipType: OfficialClipType;
  workTitle: string;
};

type OfficialClipRecord = OfficialClip & { routeIds: string[] };

const clipByRouteId = new Map<string, OfficialClip>();

for (const record of officialClips as OfficialClipRecord[]) {
  const clip: OfficialClip = {
    videoId: record.videoId,
    watchUrl: record.watchUrl,
    thumbnailUrl: record.thumbnailUrl,
    channelName: record.channelName,
    channelUrl: record.channelUrl,
    title: record.title,
    clipType: record.clipType,
    workTitle: record.workTitle,
  };
  for (const routeId of record.routeIds) {
    clipByRouteId.set(routeId, clip);
  }
}

export function getOfficialClip(routeId: string): OfficialClip | undefined {
  return clipByRouteId.get(routeId);
}

export function listOfficialClips(): OfficialClipRecord[] {
  return officialClips as OfficialClipRecord[];
}

export function getOfficialClipEmbedUrl(videoId: string): string {
  const params = new URLSearchParams({ autoplay: "1", rel: "0" });
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?${params}`;
}
