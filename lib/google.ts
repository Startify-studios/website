// Cliente mínimo de Google Calendar (solo servidor). Usa una cuenta de Google con refresh token.
import { TZ } from "@/lib/schedule";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const API = "https://www.googleapis.com/calendar/v3";

function env(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Falta la variable ${name}`);
  return v;
}

let cached: { token: string; expiresAt: number } | null = null;

async function accessToken(): Promise<string> {
  if (cached && cached.expiresAt > Date.now() + 60_000) return cached.token;

  const body = new URLSearchParams({
    client_id: env("GOOGLE_CLIENT_ID"),
    client_secret: env("GOOGLE_CLIENT_SECRET"),
    refresh_token: env("GOOGLE_REFRESH_TOKEN"),
    grant_type: "refresh_token",
  });
  const res = await fetch(TOKEN_URL, { method: "POST", body, cache: "no-store" });
  if (!res.ok) throw new Error("No se pudo renovar el acceso a Google");
  const json = (await res.json()) as { access_token: string; expires_in: number };
  cached = { token: json.access_token, expiresAt: Date.now() + json.expires_in * 1000 };
  return cached.token;
}

export function calendarId(): string {
  return process.env.GOOGLE_CALENDAR_ID || "primary";
}

export async function googleFetch(path: string, init: RequestInit = {}): Promise<Response> {
  const token = await accessToken();
  return fetch(`${API}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...(init.headers ?? {}),
    },
    cache: "no-store",
  });
}

export type Busy = { start: string; end: string };

/** Bloques ocupados del calendario entre dos instantes. */
export async function busyBetween(timeMin: string, timeMax: string): Promise<Busy[]> {
  const res = await googleFetch("/freeBusy", {
    method: "POST",
    body: JSON.stringify({ timeMin, timeMax, timeZone: TZ, items: [{ id: calendarId() }] }),
  });
  if (!res.ok) throw new Error("freeBusy");
  const json = (await res.json()) as { calendars?: Record<string, { busy?: Busy[] }> };
  return Object.values(json.calendars ?? {}).flatMap((c) => c.busy ?? []);
}

export function overlaps(a: { start: string; end: string }, b: Busy): boolean {
  return Date.parse(b.start) < Date.parse(a.end) && Date.parse(b.end) > Date.parse(a.start);
}
