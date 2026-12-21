import { Metadata } from "next";
import { CloudOff, Droplets, TriangleAlert } from "lucide-react";
import { describeWeatherCode, getForecast, type ForecastDay } from "@/lib/services/weather";
import { WeatherIcon } from "@/components/weather/WeatherIcon";

export const metadata: Metadata = {
  title: "สภาพอากาศนครนายก 7 วัน | Nakhon Nayok Trip",
  description: "พยากรณ์อากาศนครนายกล่วงหน้า 7 วัน อุณหภูมิและโอกาสฝนตก สำหรับวางแผนเที่ยว",
};

function dayLabel(date: string, index: number) {
  if (index === 0) return "วันนี้";
  if (index === 1) return "พรุ่งนี้";
  return new Date(`${date}T12:00:00+07:00`).toLocaleDateString("th-TH", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Asia/Bangkok",
  });
}

function bestDay(days: ForecastDay[]) {
  return days.reduce((best, d) => (d.rainChance < best.rainChance ? d : best), days[0]);
}

export default async function WeatherPage() {
  const forecast = await getForecast();

  return (
    <div className="space-y-5 py-5">
      <div className="space-y-1">
        <h1 className="text-[1.75rem] font-bold leading-tight text-brand-950">สภาพอากาศนครนายก</h1>
        <p className="text-[15px] text-slate-600">พยากรณ์ล่วงหน้า 7 วัน ช่วยเลือกวันไปเที่ยว</p>
      </div>

      {!forecast ? (
        <div className="flex flex-col items-center rounded-3xl bg-white p-8 text-center ring-1 ring-sand-dark/60">
          <CloudOff className="h-10 w-10 text-slate-400" />
          <p className="mt-3 font-semibold text-slate-800">โหลดพยากรณ์อากาศไม่สำเร็จ</p>
          <p className="mt-1 text-sm text-slate-500">ลองเปิดหน้านี้ใหม่อีกครั้งในภายหลัง</p>
        </div>
      ) : (
        <>
          {/* Today */}
          <section className="flex items-center gap-4 rounded-3xl bg-gradient-to-br from-sky-400 to-brand-600 p-5 text-white shadow-[0_14px_30px_-16px_rgba(29,106,232,0.9)]">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white/90">
              <WeatherIcon code={forecast[0].code} className="h-12 w-12" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-medium text-white/85">วันนี้</div>
              <div className="text-4xl font-bold leading-tight">
                {forecast[0].maxC}°
                <span className="text-xl font-semibold text-white/75"> / {forecast[0].minC}°</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 text-sm text-white/90">
                <span>{describeWeatherCode(forecast[0].code).label}</span>
                <span className="flex items-center gap-1">
                  <Droplets className="h-4 w-4" />
                  ฝน {forecast[0].rainChance}%
                </span>
              </div>
            </div>
          </section>

          {/* 7 days */}
          <section className="divide-y divide-sand rounded-3xl bg-white px-4 shadow-sm ring-1 ring-sand-dark/60">
            {forecast.map((day, i) => (
              <div key={day.date} className="flex items-center gap-3 py-3">
                <WeatherIcon code={day.code} className="h-8 w-8" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold text-slate-800">
                    {dayLabel(day.date, i)}
                  </span>
                  <span className="block truncate text-xs text-slate-500">
                    {describeWeatherCode(day.code).label}
                  </span>
                </span>
                <span
                  className={`flex w-12 shrink-0 items-center justify-end gap-0.5 text-[13px] font-semibold ${
                    day.rainChance >= 50 ? "text-brand-600" : "text-slate-400"
                  }`}
                >
                  <Droplets className="h-3.5 w-3.5" />
                  {day.rainChance}%
                </span>
                <span className="w-16 shrink-0 text-right text-sm">
                  <span className="font-bold text-slate-900">{day.maxC}°</span>
                  <span className="text-slate-400"> {day.minC}°</span>
                </span>
              </div>
            ))}
          </section>

          {/* Planning tips */}
          <section className="space-y-2.5">
            <div className="rounded-2xl bg-sand p-4 text-sm leading-relaxed text-slate-700">
              <span className="font-semibold text-brand-900">วันที่ฝนน้อยที่สุด: </span>
              {dayLabel(bestDay(forecast).date, forecast.indexOf(bestDay(forecast)))} (โอกาสฝน{" "}
              {bestDay(forecast).rainChance}%)
            </div>
            {forecast.some((d) => d.rainChance >= 60) && (
              <div className="flex items-start gap-2.5 rounded-2xl bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
                <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" />
                <span>
                  บางวันมีโอกาสฝนตกสูง ถ้าจะไปน้ำตกหรือล่องแก่ง ระวังน้ำป่าและเช็กประกาศของอุทยานก่อนออกเดินทาง
                </span>
              </div>
            )}
          </section>
        </>
      )}

      <p className="text-center text-xs text-slate-500">
        ข้อมูลพยากรณ์จาก{" "}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noreferrer"
          className="font-medium text-brand-700 underline underline-offset-2"
        >
          Open-Meteo.com
        </a>{" "}
        (CC BY 4.0) · อัปเดตทุกชั่วโมง
      </p>
    </div>
  );
}
