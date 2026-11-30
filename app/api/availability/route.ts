import { NextResponse } from "next/server";
import { candidateDays, SLOT_HOURS, slotRange } from "@/lib/schedule";
import { busyBetween, overlaps } from "@/lib/google";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const date = new URL(req.url).searchParams.get("date") ?? "";
  if (!candidateDays().includes(date)) {
    return NextResponse.json({ error: "Esa fecha no está disponible para agendar." }, { status: 400 });
  }

  try {
    const first = slotRange(date, SLOT_HOURS[0]).start;
    const last = slotRange(date, SLOT_HOURS[SLOT_HOURS.length - 1]).end;
    const busy = await busyBetween(first, last);

    const slots = SLOT_HOURS.map((hour) => {
      const range = slotRange(date, hour);
      const taken = busy.some((b) => overlaps(range, b));
      return {
        hour,
        label: `${String(hour).padStart(2, "0")}:00`,
        free: !taken,
      };
    });

    return NextResponse.json({ date, slots });
  } catch {
    return NextResponse.json(
      { error: "No pudimos consultar los horarios en este momento." },
      { status: 502 },
    );
  }
}
