import assert from "node:assert/strict";
import { test } from "node:test";
import { dramaRoutes } from "./drama-routes";
import {
  getAffiliateLinks,
  getAffiliateLinksForTourArea,
  getEsimAffiliateLinks,
  getTravelEssentials,
  getTravelEssentialsForTourArea,
  resolveAffiliateCity,
  resolveGuideAffiliateCity,
} from "./affiliates";

test("every published route resolves to a known city key", () => {
  for (const route of dramaRoutes) {
    const city = resolveAffiliateCity(route.tourArea, route.id);
    assert.ok(city.length > 0, route.id);
    const links = getAffiliateLinksForTourArea(route.tourArea, route.id);
    assert.equal(links.length, 6, route.id);
    const categories = getTravelEssentialsForTourArea(route.tourArea, route.id);
    assert.equal(categories.length, 3, route.id);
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

test("Travel Essentials exposes three categories with unlocked partners only", () => {
  const categories = getTravelEssentials("Seoul");
  assert.deepEqual(
    categories.map((category) => category.id),
    ["esim", "hotels", "tours-transport"],
  );
  assert.equal(categories[0]?.title, "Korea eSIM");
  assert.equal(categories[1]?.title, "Hotels in Seoul");
  assert.equal(categories[2]?.title, "Tours & Transport");

  const partners = categories.flatMap((category) => category.links.map((link) => link.partner));
  assert.deepEqual(partners, ["airalo", "yesim", "klook-hotels", "klook-tours", "klook-transport", "kkday"]);
  assert.ok(!partners.some((partner) => partner.includes("getyourguide") || partner.includes("trip")));
});

test("eSIM links use canonical Airalo and Yesim Korea URLs", () => {
  const links = getEsimAffiliateLinks();
  assert.equal(links.length, 2);
  assert.equal(links[0]?.partner, "airalo");
  assert.equal(links[0]?.href, "https://www.airalo.com/south-korea-esim");
  assert.equal(links[1]?.partner, "yesim");
  assert.equal(links[1]?.href, "https://yesim.app/country/south-korea/");
});

test("generated partner URLs are https with city-aware targets", () => {
  const links = getAffiliateLinks("Seoul");
  const byPartner = Object.fromEntries(links.map((link) => [link.partner, link]));

  assert.equal(byPartner.airalo.href, "https://www.airalo.com/south-korea-esim");
  assert.equal(byPartner.yesim.href, "https://yesim.app/country/south-korea/");
  assert.equal(byPartner["klook-hotels"].href, "https://www.klook.com/en-US/hotels/city/13-seoul-hotels/");
  assert.match(byPartner["klook-tours"].href, /^https:\/\/www\.klook\.com\/en-US\/search\/\?query=/);
  assert.ok(byPartner["klook-tours"].href.includes(encodeURIComponent("Seoul, South Korea")));
  assert.match(byPartner["klook-transport"].href, /AREX|T-money|transit/);
  assert.equal(byPartner.kkday.href, "https://www.kkday.com/en-us/product/productlist/Seoul");

  for (const link of links) {
    assert.doesNotThrow(() => new URL(link.href));
    assert.equal(new URL(link.href).protocol, "https:");
  }
});

test("Klook hotel landing pages use known city ids and search elsewhere", () => {
  assert.equal(
    getAffiliateLinks("Busan").find((link) => link.partner === "klook-hotels")?.href,
    "https://www.klook.com/en-US/hotels/city/46-busan-hotels/",
  );
  assert.equal(
    getAffiliateLinks("Jeju").find((link) => link.partner === "klook-hotels")?.href,
    "https://www.klook.com/en-US/hotels/city/20544-jeju-hotels/",
  );

  const gyeongjuHotels = getAffiliateLinks("Gyeongju").find((link) => link.partner === "klook-hotels");
  assert.ok(gyeongjuHotels);
  assert.match(gyeongjuHotels.href, /^https:\/\/www\.klook\.com\/en-US\/search\/\?query=/);
  assert.ok(gyeongjuHotels.href.includes(encodeURIComponent("Gyeongju, South Korea hotels")));
});

test("region-appropriate Klook transport copy and queries", () => {
  const seoul = getAffiliateLinks("Seoul").find((link) => link.partner === "klook-transport");
  assert.ok(seoul);
  assert.equal(seoul.description, "Airport rail & transit cards for Seoul");
  assert.ok(seoul.href.includes(encodeURIComponent("Seoul AREX T-money transit card")));

  const jeju = getAffiliateLinks("Jeju").find((link) => link.partner === "klook-transport");
  assert.ok(jeju);
  assert.equal(jeju.description, "Car rental & airport transfers on Jeju");
  assert.ok(jeju.href.includes(encodeURIComponent("Jeju car rental airport transfer")));

  const busan = getAffiliateLinks("Busan").find((link) => link.partner === "klook-transport");
  assert.ok(busan);
  assert.equal(busan.description, "Trains & day tours in Busan");
  assert.ok(busan.href.includes(encodeURIComponent("Busan train day tour")));
});

test("Korea fallback uses South Korea search queries and hotel search", () => {
  const links = getAffiliateLinks("Korea");
  const byPartner = Object.fromEntries(links.map((link) => [link.partner, link]));

  assert.equal(byPartner.airalo.href, "https://www.airalo.com/south-korea-esim");
  assert.equal(byPartner.yesim.href, "https://yesim.app/country/south-korea/");
  assert.ok(byPartner["klook-hotels"].href.includes(encodeURIComponent("South Korea hotels")));
  assert.ok(byPartner["klook-tours"].href.includes(encodeURIComponent("South Korea")));
  assert.ok(byPartner["klook-transport"].href.includes(encodeURIComponent("South Korea train day tour")));
  assert.equal(byPartner.kkday.href, "https://www.kkday.com/en-us/product/productlist/South%20Korea");

  for (const link of links) {
    assert.match(link.description, /Korea|South Korea|Jeju|Seoul/i);
  }
});

test("hotel category never claims distance from filming locations", () => {
  for (const city of ["Seoul", "Busan", "Jeju", "Gyeongju", "Korea"]) {
    const hotels = getTravelEssentials(city).find((category) => category.id === "hotels");
    assert.ok(hotels);
    assert.match(hotels.title, /^Hotels in /);
    assert.ok(!/near|filming|distance|stop/i.test(hotels.title));
    for (const link of hotels.links) {
      assert.ok(!/near|filming|distance|stop/i.test(link.description));
    }
  }
});

test("link copy names unlocked partners for the resolved city", () => {
  const categories = getTravelEssentialsForTourArea("Gamcheon and Nampo, Busan");
  assert.equal(categories[1]?.title, "Hotels in Busan");
  assert.equal(categories[1]?.links[0]?.label, "Klook Hotels");
  assert.equal(categories[2]?.links[0]?.label, "Klook");
  assert.equal(categories[2]?.links[0]?.description, "Tours, tickets & passes in Busan");
  assert.equal(categories[2]?.links[2]?.label, "KKday");
  assert.equal(categories[2]?.links[2]?.description, "Tours & tickets in Busan");
});
