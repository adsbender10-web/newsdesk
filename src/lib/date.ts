const parts = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

function read(iso: string) {
  const out: Record<string, string> = {};
  for (const part of parts.formatToParts(new Date(iso))) out[part.type] = part.value;
  return out;
}

/** "7 Dec 2026" */
export function formatDate(iso: string): string {
  const p = read(iso);
  return `${p.day} ${p.month} ${p.year}`;
}

/** "5:40 pm" */
export function formatTime(iso: string): string {
  const p = read(iso);
  return `${p.hour}:${p.minute} ${p.dayPeriod.toLowerCase()}`;
}

/** "7 Dec 2026, 5:40 pm IST" */
export function formatDateTime(iso: string): string {
  return `${formatDate(iso)}, ${formatTime(iso)} IST`;
}

/** "7 Dec, 5:40 pm" for dense lists. */
export function formatShort(iso: string): string {
  const p = read(iso);
  return `${p.day} ${p.month}, ${formatTime(iso)}`;
}
