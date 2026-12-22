"use client";

import { useEffect, useState } from "react";

// Live "sky card" for a resort's location, from Open-Meteo (free, no API key, CORS-enabled).
// The icon is animated (turning sun rays, drifting clouds, falling rain, flashing bolts) and
// each condition gets a short line of its own, so it reads as part of the story, not a widget.
const COORDS: Record<string, { lat: number; lon: number }> = {
  Munnar: { lat: 10.0889, lon: 77.0595 },
  Thekkady: { lat: 9.6, lon: 77.1667 },
};

type Kind = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

// WMO weather codes -> an icon kind.
function kindOf(code: number): Kind {
  if (code === 0) return "clear";
  if (code <= 2) return "partly";
  if (code === 3) return "cloudy";
  if (code === 45 || code === 48) return "fog";
  if (code >= 51 && code <= 57) return "drizzle";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "rain";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "snow";
  if (code >= 95) return "storm";
  return "cloudy";
}

function lineFor(kind: Kind, night: boolean): string {
  switch (kind) {
    case "clear": return night ? "A clear sky, thick with stars." : "Sun spilling over the hills.";
    case "partly": return night ? "The moon, half-hidden by drifting cloud." : "Sunlight slipping through the clouds.";
    case "cloudy": return "Soft cloud resting on the ridges.";
    case "fog": return "The mist has come down to say hello.";
    case "drizzle": return "A fine drizzle on the leaves.";
    case "rain": return "Rain on the canopy. A good hour for chai.";
    case "snow": return "A rare, quiet hush of snow.";
    case "storm": return "Thunder rolling across the valley.";
  }
}

const CLOUD = "M14 36a8 8 0 0 1-1.2-15.92A11 11 0 0 1 34 17a9.5 9.5 0 0 1 1 19Z";

function Sun() {
  return (
    <g>
      <g className="wx-rays">
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1="24" y1="4" x2="24" y2="9" transform={`rotate(${i * 45} 24 24)`} />
        ))}
      </g>
      <circle className="wx-core" cx="24" cy="24" r="8" />
    </g>
  );
}

function Moon() {
  return (
    <g>
      <path className="wx-moon" d="M36 28.5A13 13 0 0 1 19.5 12a13 13 0 1 0 16.5 16.5Z" />
      <path className="wx-star" d="M37 11v4M35 13h4" style={{ ["--d" as string]: "0s" }} />
      <path className="wx-star" d="M12 8v3M10.5 9.5h3" style={{ ["--d" as string]: "1.1s" }} />
    </g>
  );
}

function Icon({ kind, night }: { kind: Kind; night: boolean }) {
  const drops = (n: number, y: number) =>
    Array.from({ length: n }, (_, i) => (
      <line key={i} className="wx-drop" x1={17 + i * 7} y1={y} x2={15.5 + i * 7} y2={y + 5} style={{ ["--d" as string]: `${i * 0.28}s` }} />
    ));
  return (
    <svg className={`wx-icon wx-icon--${kind}${night ? " is-night" : ""}`} viewBox="0 0 48 48" width="38" height="38" aria-hidden="true" focusable="false">
      {kind === "clear" && (night ? <Moon /> : <Sun />)}
      {kind === "partly" && (
        <>
          <g transform="translate(-7 -8) scale(.85)">{night ? <Moon /> : <Sun />}</g>
          <path className="wx-cloud" d={CLOUD} transform="translate(3 3) scale(.9)" />
        </>
      )}
      {kind === "cloudy" && <path className="wx-cloud" d={CLOUD} />}
      {kind === "fog" && (
        <g className="wx-fog">
          <line x1="8" y1="17" x2="40" y2="17" />
          <line x1="12" y1="24" x2="44" y2="24" style={{ ["--d" as string]: "-2s" }} />
          <line x1="6" y1="31" x2="36" y2="31" style={{ ["--d" as string]: "-4s" }} />
        </g>
      )}
      {(kind === "drizzle" || kind === "rain" || kind === "storm") && (
        <>
          <path className="wx-cloud" d={CLOUD} transform="translate(0 -7)" />
          {kind === "drizzle" && drops(3, 33)}
          {kind === "rain" && drops(4, 32)}
          {kind === "storm" && <path className="wx-bolt" d="M26 28l-6 8h5l-3 8" />}
        </>
      )}
      {kind === "snow" && (
        <>
          <path className="wx-cloud" d={CLOUD} transform="translate(0 -7)" />
          {[0, 1, 2].map((i) => (
            <circle key={i} className="wx-flake" cx={18 + i * 6} cy="34" r="1.6" style={{ ["--d" as string]: `${i * 0.5}s` }} />
          ))}
        </>
      )}
    </svg>
  );
}

type Reading = { temp: number; feels: number; humidity: number; wind: number; code: number; night: boolean };

export default function LiveWeather({ location }: { location: string }) {
  const [reading, setReading] = useState<Reading | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const at = COORDS[location];
    if (!at) return;
    let cancelled = false;
    const load = async () => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${at.lat}&longitude=${at.lon}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day&timezone=auto`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(String(res.status));
        const c = (await res.json()).current;
        if (cancelled) return;
        setReading({
          temp: Math.round(c.temperature_2m),
          feels: Math.round(c.apparent_temperature),
          humidity: Math.round(c.relative_humidity_2m),
          wind: Math.round(c.wind_speed_10m),
          code: c.weather_code,
          night: c.is_day === 0,
        });
        setFailed(false);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };
    load();
    const timer = setInterval(load, 10 * 60 * 1000); // refresh every 10 minutes
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [location]);

  // If the live feed is unreachable, show nothing rather than a broken or stale reading.
  if (failed && !reading) return null;

  const kind = reading ? kindOf(reading.code) : null;
  return (
    <div className={`wx${reading ? "" : " wx--loading"}`} role="status" aria-live="polite">
      <div className="wx__icon">{reading && kind ? <Icon kind={kind} night={reading.night} /> : <span className="wx__pulse" />}</div>
      <div className="wx__text">
        <p className="wx__live">
          <span className="wx__dot" aria-hidden="true" />
          Live · right now in {location}
        </p>
        {reading && kind ? (
          <>
            <p className="wx__temp">
              {reading.temp}
              <sup>°C</sup>
            </p>
            <p className="wx__line">{lineFor(kind, reading.night)}</p>
            <p className="wx__stats">
              <span>Feels {reading.feels}°</span>
              <span>Humidity {reading.humidity}%</span>
              <span>Wind {reading.wind} km/h</span>
            </p>
          </>
        ) : (
          <p className="wx__line">Checking the sky over {location}…</p>
        )}
      </div>
    </div>
  );
}
