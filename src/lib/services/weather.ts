/** 7-day forecast for Nakhon Nayok from Open-Meteo (free, no API key). */
export const NAKHON_NAYOK = { lat: 14.2069, lng: 101.2131 };

export interface ForecastDay {
  date: string;
  code: number;
  maxC: number;
  minC: number;
  rainChance: number;
}

export type WeatherKind = "clear" | "partly" | "cloudy" | "fog" | "rain" | "storm" | "unknown";

const LABELS: Record<WeatherKind, string> = {
  clear: "ท้องฟ้าแจ่มใส",
  partly: "มีเมฆบางส่วน",
  cloudy: "เมฆมาก",
  fog: "มีหมอก",
  rain: "ฝนตก",
  storm: "พายุฝนฟ้าคะนอง",
  unknown: "ไม่ทราบสภาพอากาศ",
};

export function describeWeatherCode(code: number): { kind: WeatherKind; label: string } {
  let kind: WeatherKind = "unknown";
  if (code === 0) kind = "clear";
  else if (code === 1 || code === 2) kind = "partly";
  else if (code === 3) kind = "cloudy";
  else if (code === 45 || code === 48) kind = "fog";
  else if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) kind = "rain";
  else if (code >= 95 && code <= 99) kind = "storm";
  return { kind, label: LABELS[kind] };
}

type Daily = {
  time?: unknown;
  weather_code?: unknown;
  temperature_2m_max?: unknown;
  temperature_2m_min?: unknown;
  precipitation_probability_max?: unknown;
};

export function parseForecast(json: unknown): ForecastDay[] {
  const daily = (json as { daily?: Daily } | null)?.daily;
  if (!daily || !Array.isArray(daily.time)) return [];
  const arr = (v: unknown) => (Array.isArray(v) ? (v as number[]) : []);
  const codes = arr(daily.weather_code);
  const max = arr(daily.temperature_2m_max);
  const min = arr(daily.temperature_2m_min);
  const rain = arr(daily.precipitation_probability_max);

  return (daily.time as string[]).map((date, i) => ({
    date,
    code: codes[i] ?? -1,
    maxC: Math.round(max[i] ?? 0),
    minC: Math.round(min[i] ?? 0),
    rainChance: Math.round(rain[i] ?? 0),
  }));
}

export async function getForecast(): Promise<ForecastDay[] | null> {
  const url =
    `https://api.open-meteo.com/v1/forecast?latitude=${NAKHON_NAYOK.lat}&longitude=${NAKHON_NAYOK.lng}` +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
    "&timezone=Asia%2FBangkok&forecast_days=7";
  try {
    const res = await fetch(url, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const days = parseForecast(await res.json());
    return days.length ? days : null;
  } catch {
    return null;
  }
}
