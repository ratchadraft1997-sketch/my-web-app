import assert from "node:assert/strict";
import { test } from "node:test";
import { distanceKm, formatDistance } from "./geo";

test("distanceKm measures straight-line distance between two points", () => {
  // Bangkok (Victory Monument) to Nakhon Nayok city hall is roughly 88 km in a straight line
  const km = distanceKm({ lat: 13.7649, lng: 100.5383 }, { lat: 14.2069, lng: 101.2131 });
  assert.ok(km > 85 && km < 92, `got ${km}`);
  assert.equal(distanceKm({ lat: 14.2, lng: 101.2 }, { lat: 14.2, lng: 101.2 }), 0);
});

test("formatDistance shows metres when close and rounds kilometres", () => {
  assert.equal(formatDistance(0.35), "~350 ม.");
  assert.equal(formatDistance(4.26), "~4.3 กม.");
  assert.equal(formatDistance(87.6), "~88 กม.");
});
