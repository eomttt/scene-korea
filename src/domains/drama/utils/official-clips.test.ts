import assert from "node:assert/strict";
import { test } from "node:test";
import { dramaRoutes, getDramaRoute } from "./drama-routes";
import {
  getOfficialClip,
  getOfficialClipEmbedUrl,
  listOfficialClips,
} from "./official-clips";

const OFFICIAL_CHANNEL_PREFIXES = [
  "Netflix",
  "tvN DRAMA",
  "JTBC Drama",
  "SBS",
  "MBCdrama",
  "CJ ENM",
  "Prime Video",
  "Sony Pictures Animation",
  "ENA",
  "Apple TV",
  "A24",
  "NEON",
  "Marvel Entertainment",
  "Well Go USA",
  "Magnolia",
  "Lotte Entertainment",
  "KBS",
  "플러스엠",
];

test("official clips map to published tours with stable embed URLs", () => {
  const clips = listOfficialClips();
  assert.ok(clips.length >= 1);

  const videoIds = new Set<string>();
  for (const clip of clips) {
    assert.match(clip.videoId, /^[\w-]{6,}$/, clip.videoId);
    assert.equal(clip.watchUrl, `https://www.youtube.com/watch?v=${clip.videoId}`, clip.videoId);
    assert.match(clip.thumbnailUrl, /^https:\/\/i\.ytimg\.com\/vi\//, clip.videoId);
    assert.match(clip.channelUrl, /^https:\/\/www\.youtube\.com\//, clip.videoId);
    assert.ok(["scene", "teaser", "trailer"].includes(clip.clipType), clip.videoId);
    assert.ok(clip.title && clip.workTitle && clip.channelName, clip.videoId);
    assert.ok(
      OFFICIAL_CHANNEL_PREFIXES.some((prefix) => clip.channelName.startsWith(prefix)),
      `${clip.videoId}: ${clip.channelName}`,
    );
    assert.ok(clip.routeIds.length >= 1, clip.videoId);
    assert.equal(videoIds.has(clip.videoId), false, `duplicate videoId ${clip.videoId}`);
    videoIds.add(clip.videoId);

    for (const routeId of clip.routeIds) {
      const route = getDramaRoute(routeId);
      assert.ok(route, routeId);
      assert.deepEqual(route?.officialClip?.videoId, clip.videoId, routeId);
      assert.equal(getOfficialClip(routeId)?.videoId, clip.videoId, routeId);
    }

    const embed = getOfficialClipEmbedUrl(clip.videoId);
    assert.match(embed, /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
    assert.match(embed, /autoplay=1/);
    assert.match(embed, /rel=0/);
  }
});

test("tours without a verified clip keep an empty officialClip field", () => {
  const without = dramaRoutes.find((route) => !route.officialClip);
  assert.ok(without, "expected at least one tour without an official clip");
  assert.equal(getOfficialClip(without.id), undefined);
  assert.equal(without.officialClip, undefined);
});

test("licensed location photos stay intact when a clip is present", () => {
  const withBoth = dramaRoutes.find((route) => route.officialClip && route.images.length > 0);
  assert.ok(withBoth);
  assert.ok(withBoth.images.every((image) => image.image), withBoth.id);
  assert.doesNotMatch(withBoth.images[0]?.image ?? "", /ytimg|youtube/i, withBoth.id);
  assert.equal(withBoth.image, withBoth.images[0]?.image, withBoth.id);
});
