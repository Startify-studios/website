import { NextResponse } from "next/server";
import { candidateDays, SLOT_HOURS, slotRange, TZ } from "@/lib/schedule";
import { busyBetween, calendarId, googleFetch, overlaps } from "@/lib/google";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Body = {
  date?: unknown;
  hour?: unknown;
  name?: unknown;
  email?: unknown;
  project?: unknown;
  consent?: unknown;
};

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Solicitud no válida." }, { status: 400 });
  }

  const date = String(body.date ?? "");
  const hour = Number(body.hour);
  const name = String(body.name ?? "").trim().slice(0, 120);
  const email = String(body.email ?? "").trim().slice(0, 160);
  const project = String(body.project ?? "").trim().slice(0, 1000);

  if (!candidateDays().includes(date) || !SLOT_HOURS.includes(hour)) {
    return NextResponse.json({ error: "Ese horario no está disponible." }, { status: 400 });
  }
  if (name.length < 2) {
    return NextResponse.json({ error: "Escribe tu nombre." }, { status: 400 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ error: "Escribe un correo válido." }, { status: 400 });
  }
  if (body.consent !== true) {
    return NextResponse.json(
      { error: "Debes autorizar el tratamiento de datos para agendar." },
      { status: 400 },
    );
  }

  const range = slotRange(date, hour);

  try {
    // Revalidar justo antes de crear: alguien pudo tomar el horario.
    const busy = await busyBetween(range.start, range.end);
    if (busy.some((b) => overlaps(range, b))) {
      return NextResponse.json(
        { error: "Ese horario acaba de ocuparse. Elige otro, por favor." },
        { status: 409 },
      );
    }

    const res = await googleFetch(
      `/calendars/${encodeURIComponent(calendarId())}/events?conferenceDataVersion=1&sendUpdates=all`,
      {
        method: "POST",
        body: JSON.stringify({
          summary: `Diagnóstico Startify · ${name}`,
          description: `Proyecto:\n${project || "(sin detalle)"}\n\nContacto: ${email}`,
          start: { dateTime: range.start, timeZone: TZ },
          end: { dateTime: range.end, timeZone: TZ },
          attendees: [{ email }],
          conferenceData: {
            createRequest: {
              requestId: crypto.randomUUID(),
              conferenceSolutionKey: { type: "hangoutsMeet" },
            },
          },
        }),
      },
    );
    if (!res.ok) throw new Error("insert");

    const event = (await res.json()) as { hangoutLink?: string };
    return NextResponse.json({ ok: true, meetLink: event.hangoutLink ?? null, start: range.start });
  } catch {
    return NextResponse.json(
      { error: "No pudimos crear la cita. Intenta de nuevo en un momento." },
      { status: 502 },
    );
  }
}
