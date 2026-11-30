// Reglas de agenda de Startify. Zona horaria de Colombia (UTC-05:00, sin cambio de hora).
export const TZ = "America/Bogota";
export const OFFSET = "-05:00";
export const SLOT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16]; // inicio de cada cita de 1 h
export const DAYS_AHEAD = 30;

function ymdParts(ymd: string) {
  const [y, m, d] = ymd.split("-").map(Number);
  return { y, m, d };
}

export function addDays(ymd: string, n: number): string {
  const { y, m, d } = ymdParts(ymd);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

export function isWeekday(ymd: string): boolean {
  const { y, m, d } = ymdParts(ymd);
  const wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return wd >= 1 && wd <= 5;
}

/** Fecha de hoy en Colombia (YYYY-MM-DD). */
export function bogotaToday(): string {
  return new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Días que se pueden agendar: hábiles, a partir de mañana, hasta DAYS_AHEAD. */
export function candidateDays(): string[] {
  const today = bogotaToday();
  return Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(today, i + 1)).filter(isWeekday);
}

/** Inicio y fin de la cita de una hora dada, con offset de Colombia. */
export function slotRange(ymd: string, hour: number) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    start: `${ymd}T${pad(hour)}:00:00${OFFSET}`,
    end: `${ymd}T${pad(hour + 1)}:00:00${OFFSET}`,
  };
}
