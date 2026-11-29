/** Sends a quote request. Configure VITE_QUOTE_ENDPOINT to connect a real backend. */
export async function submitQuote(payload) {
  const url = import.meta.env.VITE_QUOTE_ENDPOINT;
  if (!url) {
    await new Promise((r) => setTimeout(r, 900));
    console.info('[quote] Demo mode — no endpoint configured. Payload:', payload);
    return { ok: true, id: `DEMO-${Date.now().toString(36).toUpperCase()}` };
  }
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`We couldn't send your request (error ${res.status}). Please try again.`);
  return res.json().catch(() => ({ ok: true }));
}
