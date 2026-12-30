// Sends form submissions to the Google Sheet (through the Apps Script web app).
// Server only. The web app address and the secret live in environment settings, never in the code.
// GOOGLE_SHEETS_WEBHOOK_URL = the web app address (ends in /exec); GOOGLE_SHEETS_SECRET = the same secret as in the script.

export const sheetsConfigured = () => !!process.env.GOOGLE_SHEETS_WEBHOOK_URL && !!process.env.GOOGLE_SHEETS_SECRET;

/** Adds one row. Throws if the sheet could not be reached or refused it, so callers decide how much that matters. */
export async function sendToSheet(payload: Record<string, unknown>): Promise<void> {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_SECRET;
  if (!url || !secret) throw new Error("Google Sheets is not set up (missing GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_SECRET)");
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" }, // Apps Script reads the raw text and parses it itself
    body: JSON.stringify({ ...payload, secret }),
    redirect: "follow",
    signal: AbortSignal.timeout(20_000),
  });
  const text = await res.text();
  let data: { ok?: boolean; error?: string } = {};
  try {
    data = JSON.parse(text);
  } catch {
    /* not JSON */
  }
  if (!res.ok || !data.ok) throw new Error(`Google Sheets said: ${data.error || `HTTP ${res.status}`}`);
}
