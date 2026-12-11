/*
  Open times for a 15-minute call on one day (date as "YYYY-MM-DD"),
  for example ["9:00 AM", "9:15 AM"]. Read from the address in
  NEXT_PUBLIC_BOOKING_SLOTS_ENDPOINT (?date=...), for example a calendar
  service. Set it in .env.local.

  Not connected yet: without that address every day has no open times.

  Usage:
    const slots = await getOpenSlots("2026-12-14");
*/
const ENDPOINT = process.env.NEXT_PUBLIC_BOOKING_SLOTS_ENDPOINT;

export async function getOpenSlots(date) {
  if (!ENDPOINT) return [];

  const response = await fetch(`${ENDPOINT}?date=${date}`);
  if (!response.ok) throw new Error(`Open times not loaded (${response.status}).`);
  return response.json();
}
