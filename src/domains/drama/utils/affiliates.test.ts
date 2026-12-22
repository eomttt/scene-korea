import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { dramaRoutes } from "./drama-routes";
import {
  getAffiliateLinks,
  getAffiliateLinksForTourArea,
  resolveAffiliateCity,
  resolveGuideAffiliateCity,
} from "./affiliates";

const originalEnv = process.env;

afterEach(() => {
  process.env = originalEnv;
});

test("every published route resolves to a known city key", () => {
  for (const route of dramaRoutes) {
    const city = resolveAffiliateCity(route.tourArea, route.id);
    assert.ok(city.length > 0, route.id);
    const links = getAffiliateLinksForTourArea(route.tourArea, route.id);
    assert.equal(links.length, 3, route.id);
  }
});

test("major destinations map from representative tourArea strings", () => {
  const cases: Array<[string, string]> = [
    ["Haenggung-dong, Suwon", "Suwon"],
    ["Itaewon, Seoul", "Seoul"],
    ["Jagalchi Market, Busan", "Busan"],
    ["Southern Jeju", "Jeju"],
    ["Canal Walk, Songdo, Incheon", "Incheon"],
    ["Pyeongchang and Gangneung", "Gangneung"],
    ["Yongpyong Resort, Pyeongchang", "Pyeongchang"],
    ["Cheomseongdae and Daereungwon, Gyeongju", "Gyeongju"],
    ["Nami Island, Chuncheon", "Chuncheon"],
    ["Petite France, Gapyeong", "Gapyeong"],
    ["Jeonju", "Jeonju"],
    ["Pocheon Art Valley, Pocheon", "Pocheon"],
    ["Wolpo Beach, Pohang", "Pohang"],
    ["Central Cheongju", "Cheongju"],
    ["MMCA Gwacheon sculpture park", "Gwacheon"],
  ];

  for (const [tourArea, expected] of cases) {
    assert.equal(resolveAffiliateCity(tourArea), expected, tourArea);
  }
});

test("unknown areas fall back to Korea", () => {
  assert.equal(resolveAffiliateCity("Somewhere unfamiliar"), "Korea");
  assert.equal(resolveAffiliateCity(""), "Korea");
});

test("guide city is shared when unanimous and Korea when mixed", () => {
  assert.equal(resolveGuideAffiliateCity(["Jagalchi Market, Busan", "Gwangalli Beach boulevard, Busan"]), "Busan");
  assert.equal(resolveGuideAffiliateCity(["Itaewon, Seoul", "Hwaseong Fortress, Suwon"]), "Korea");
  assert.equal(resolveGuideAffiliateCity([]), "Korea");
});

test("generated partner URLs are https with encoded query parameters", () => {
  const links = getAffiliateLinks("Seoul");
  const byPartner = Object.fromEntries(links.map((link) => [link.partner, link]));

  assert.match(byPartner.klook.href, /^https:\/\/www\.klook\.com\/en-US\/search\/\?query=/);
  assert.ok(byPartner.klook.href.includes(encodeURIComponent("Seoul, South Korea")));

  assert.match(byPartner.getyourguide.href, /^https:\/\/www\.getyourguide\.com\/s\/\?/);
  assert.ok(byPartner.getyourguide.href.includes("q=Seoul%2C+South+Korea") || byPartner.getyourguide.href.includes(encodeURIComponent("Seoul, South Korea")));

  assert.match(byPartner.trip.href, /^https:\/\/www\.trip\.com\/hotels\/list\?searchWord=/);
  assert.ok(byPartner.trip.href.includes(encodeURIComponent("Seoul, South Korea")));

  for (const link of links) {
    assert.doesNotThrow(() => new URL(link.href));
    assert.equal(new URL(link.href).protocol, "https:");
  }
});

test("GetYourGuide appends partner_id only when configured", () => {
  process.env = { ...originalEnv };
  delete process.env.NEXT_PUBLIC_GYG_PARTNER_ID;
  const withoutPartner = getAffiliateLinks("Jeju").find((link) => link.partner === "getyourguide");
  assert.ok(withoutPartner);
  assert.equal(new URL(withoutPartner.href).searchParams.has("partner_id"), false);

  process.env.NEXT_PUBLIC_GYG_PARTNER_ID = "partner-123";
  const withPartner = getAffiliateLinks("Jeju").find((link) => link.partner === "getyourguide");
  assert.ok(withPartner);
  assert.equal(new URL(withPartner.href).searchParams.get("partner_id"), "partner-123");
});

test("Korea fallback uses a South Korea search query", () => {
  const links = getAffiliateLinks("Korea");
  for (const link of links) {
    assert.ok(link.href.includes(encodeURIComponent("South Korea")) || link.href.includes("South+Korea"), link.partner);
    assert.match(link.description, /Korea/);
  }
});

test("link copy names each partner for the resolved city", () => {
  const links = getAffiliateLinksForTourArea("Gamcheon and Nampo, Busan");
  assert.equal(links[0]?.label, "Klook");
  assert.equal(links[0]?.description, "Tours, tickets & passes in Busan");
  assert.equal(links[1]?.label, "GetYourGuide");
  assert.equal(links[1]?.description, "Guided tours & day trips in Busan");
  assert.equal(links[2]?.label, "Trip.com");
  assert.equal(links[2]?.description, "Hotels & trains in Busan");
});
