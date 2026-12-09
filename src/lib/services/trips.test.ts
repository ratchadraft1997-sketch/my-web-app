import assert from "node:assert/strict";
import { test } from "node:test";
import { FALLBACK_PLACES } from "../data/placesData";
import { getCuratedTrips } from "./trips";

test("provides five curated trips that reference listed places", () => {
  const trips = getCuratedTrips();
  const placeSlugs = new Set(FALLBACK_PLACES.map((place) => place.slug));

  assert.equal(trips.length, 5);
  assert.equal(new Set(trips.map((trip) => trip.id)).size, trips.length);

  for (const trip of trips) {
    assert.ok(trip.items.length > 0, `${trip.title} has no stops`);
    for (const item of trip.items) {
      assert.ok(placeSlugs.has(item.placeSlug), `${item.placeSlug} is not listed`);
      assert.ok(item.googleMapsUrl, `${item.placeName} has no map link`);
    }
  }
});
