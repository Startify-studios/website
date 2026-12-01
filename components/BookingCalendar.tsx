"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { bogotaToday, candidateDays } from "@/lib/schedule";

type Slot = { hour: number; label: string; free: boolean };
type Msg = { type: "err" | "info"; text: string };
type Done = { email: string; day: string; label: string; meetLink: string | null };

const DONE_KEY = "startify:booking-confirmed";

const DOW = ["L", "M", "X", "J", "V", "S", "D"];

function fmtDay(ymd: string) {
  const [y, m, d] = ymd.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });
}

function monthTitle(ym: string) {
  const [y, m] = ym.split("-").map(Number);
  const s = new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("es-CO", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

function shiftMonth(ym: string, n: number) {
  const [y, m] = ym.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + n, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** Celdas del mes en semana lunes–domingo; null = relleno antes del día 1. */
function monthCells(ym: string): (string | null)[] {
  const [y, m] = ym.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1, 1));
  const lead = (first.getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (string | null)[] = Array(lead).fill(null);
  for (let d = 1; d <= count; d++) {
    cells.push(`${ym}-${String(d).padStart(2, "0")}`);
  }
  return cells;
}

export default function BookingCalendar() {
  const [days, setDays] = useState<string[]>([]);
  const [cursor, setCursor] = useState<string>("");
  const [day, setDay] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [project, setProject] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg | null>(null);
  const [done, setDone] = useState<Done | null>(null);

  // Recuperar la confirmación guardada en este navegador (sobrevive a recargas).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(DONE_KEY);
      if (raw) setDone(JSON.parse(raw) as Done);
    } catch {
      // sin acceso a localStorage: simplemente no se recupera
    }
  }, []);

  function reset() {
    try {
      localStorage.removeItem(DONE_KEY);
    } catch {
      // ignorar
    }
    setDone(null);
    setDay(null);
    setSlot(null);
    setSlots(null);
    setMsg(null);
  }

  // Se calcula en el cliente para evitar diferencias de fecha entre servidor y navegador.
  useEffect(() => {
    const list = candidateDays();
    setDays(list);
    // Abrir en el primer mes que tenga días reservables (no en el mes actual).
    setCursor((list[0] ?? bogotaToday()).slice(0, 7));
  }, []);

  const allowed = useMemo(() => new Set(days), [days]);
  const minMonth = days[0]?.slice(0, 7) ?? "";
  const maxMonth = days[days.length - 1]?.slice(0, 7) ?? "";

  useEffect(() => {
    if (!day) return;
    let live = true;
    setSlots(null);
    setSlot(null);
    setMsg(null);
    fetch(`/api/availability?date=${day}`)
      .then(async (r) => ({ ok: r.ok, json: await r.json() }))
      .then(({ ok, json }) => {
        if (!live) return;
        if (!ok) {
          setMsg({ type: "err", text: json.error ?? "No pudimos cargar los horarios." });
          setSlots([]);
          return;
        }
        setSlots(json.slots as Slot[]);
      })
      .catch(() => {
        if (!live) return;
        setMsg({ type: "err", text: "No pudimos cargar los horarios. Intenta de nuevo." });
        setSlots([]);
      });
    return () => {
      live = false;
    };
  }, [day]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!day || !slot) return;
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date: day, hour: slot.hour, name, email, project, consent }),
      });
      const json = await res.json();
      if (!res.ok) {
        setMsg({ type: "err", text: json.error ?? "No pudimos agendar la cita." });
        if (res.status === 409) {
          // El horario se ocupó mientras elegían: recargar las horas del día.
          setSlot(null);
          setSlots(null);
          const again = await fetch(`/api/availability?date=${day}`).then((r) => r.json());
          if (again.slots) setSlots(again.slots as Slot[]);
        }
        return;
      }
      const confirmed: Done = { email, day, label: slot.label, meetLink: json.meetLink ?? null };
      setDone(confirmed);
      try {
        localStorage.setItem(DONE_KEY, JSON.stringify(confirmed));
      } catch {
        // sin localStorage la confirmación solo dura hasta recargar
      }
    } catch {
      setMsg({ type: "err", text: "Hubo un problema de conexión. Intenta de nuevo." });
    } finally {
      setBusy(false);
    }
  }

  if (done) {
    return (
      <div className="bk-card" role="status">
        <p className="mono mono-em">Cita confirmada</p>
        <h3 className="bk-title">
          {fmtDay(done.day)} a las {done.label}
        </h3>
        <p className="bk-msg">
          Te enviamos la invitación a <strong>{done.email}</strong> con el enlace de Google Meet.
        </p>
        {done.meetLink && (
          <p className="bk-msg">
            <a className="link-line" href={done.meetLink} target="_blank" rel="noopener noreferrer">
              Abrir la reunión en Google Meet
            </a>
          </p>
        )}
        <p className="bk-msg">
          <button type="button" className="bk-btn" onClick={reset}>
            Agendar otra cita
          </button>
        </p>
      </div>
    );
  }

  const canPrev = cursor !== "" && cursor > minMonth;
  const canNext = cursor !== "" && cursor < maxMonth;

  return (
    <div className="bk-card">
      <div className="bk-cal-head">
        <button
          type="button"
          className="bk-nav"
          aria-label="Mes anterior"
          disabled={!canPrev}
          onClick={() => setCursor((c) => shiftMonth(c, -1))}
        >
          ‹
        </button>
        <p className="bk-cal-title" aria-live="polite">
          {cursor ? monthTitle(cursor) : ""}
        </p>
        <button
          type="button"
          className="bk-nav"
          aria-label="Mes siguiente"
          disabled={!canNext}
          onClick={() => setCursor((c) => shiftMonth(c, 1))}
        >
          ›
        </button>
      </div>

      <div className="bk-grid" role="grid" aria-label="Días disponibles">
        {DOW.map((d) => (
          <span key={d} className="bk-dow" aria-hidden="true">
            {d}
          </span>
        ))}
        {cursor &&
          monthCells(cursor).map((cell, i) =>
            cell === null ? (
              <span key={`b${i}`} aria-hidden="true" />
            ) : (
              <button
                key={cell}
                type="button"
                className="bk-day"
                disabled={!allowed.has(cell)}
                aria-pressed={day === cell}
                aria-label={fmtDay(cell)}
                onClick={() => setDay(cell)}
              >
                {Number(cell.slice(8, 10))}
              </button>
            ),
          )}
      </div>

      {day && (
        <>
          <p className="mono mono-em">Horas para {fmtDay(day)} (Colombia)</p>
          {slots === null && <p className="bk-msg">Cargando horarios…</p>}
          {slots && slots.length > 0 && (
            <div className="bk-slots">
              {slots.map((s) => (
                <button
                  key={s.hour}
                  type="button"
                  className="bk-btn"
                  disabled={!s.free}
                  aria-pressed={slot?.hour === s.hour}
                  onClick={() => setSlot(s)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          )}
        </>
      )}

      {msg && <p className={msg.type === "err" ? "bk-msg bk-err" : "bk-msg"}>{msg.text}</p>}

      {day && slot && (
        <form className="bk-form" onSubmit={submit}>
          <p className="mono mono-em">Tus datos</p>
          <label className="bk-field">
            Nombre
            <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} autoComplete="name" />
          </label>
          <label className="bk-field">
            Correo
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
          </label>
          <label className="bk-field">
            Cuéntanos tu proyecto (opcional)
            <textarea rows={3} value={project} onChange={(e) => setProject(e.target.value)} maxLength={1000} />
          </label>
          <label className="bk-check">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} required />
            <span>
              He leído y autorizo el tratamiento de mis datos conforme a la{" "}
              <Link href="/politica-de-privacidad">Política de Tratamiento de Información</Link>.
            </span>
          </label>
          <button type="submit" className="btn-cta bk-submit" disabled={busy || !consent}>
            {busy ? "Agendando…" : `Confirmar ${slot.label}`}
          </button>
        </form>
      )}
    </div>
  );
}
