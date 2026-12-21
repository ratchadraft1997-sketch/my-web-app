import assert from "node:assert/strict";
import { test } from "node:test";
import { parseForecast, describeWeatherCode } from "./weather";

const SAMPLE = {
  daily: {
    time: ["2026-12-21", "2026-12-22"],
    weather_code: [2, 61],
    temperature_2m_max: [30.04, 29.1],
    temperature_2m_min: [21.9, 19.66],
    precipitation_probability_max: [0, 70],
  },
};

test("parseForecast turns Open-Meteo daily arrays into rounded days", () => {
  const days = parseForecast(SAMPLE);
  assert.equal(days.length, 2);
  assert.deepEqual(days[0], {
    date: "2026-12-21",
    code: 2,
    maxC: 30,
    minC: 22,
    rainChance: 0,
  });
  assert.equal(days[1].rainChance, 70);
  assert.equal(days[1].minC, 20);
});

test("parseForecast returns an empty list for malformed data", () => {
  assert.deepEqual(parseForecast({}), []);
  assert.deepEqual(parseForecast(null), []);
});

test("describeWeatherCode gives a Thai label per WMO code group", () => {
  assert.equal(describeWeatherCode(0).label, "ท้องฟ้าแจ่มใส");
  assert.equal(describeWeatherCode(2).label, "มีเมฆบางส่วน");
  assert.equal(describeWeatherCode(61).label, "ฝนตก");
  assert.equal(describeWeatherCode(95).label, "พายุฝนฟ้าคะนอง");
  assert.equal(describeWeatherCode(999).label, "ไม่ทราบสภาพอากาศ");
});
