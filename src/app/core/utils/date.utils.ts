// Date du jour au format 'YYYY-MM-DD' (en heure locale, pas en UTC)
export function todayIso(): string {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 10);
}
