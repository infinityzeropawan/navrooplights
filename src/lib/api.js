/** Sends a quote request to the backend SMTP endpoint (/api/quote by default). */
export async function submitQuote(payload) {
  const url = import.meta.env.VITE_QUOTE_ENDPOINT || '/api/quote';
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `We couldn't send your request (error ${res.status}). Please try again.`);
  }
  return data;
}
