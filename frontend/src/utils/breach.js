// Privacy-preserving breach check (k-anonymity): only the first 5 hex characters of the
// SHA-1 hash leave the browser. The password and full hash are never sent.
export async function pwnedCount(pw) {
  const digest = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(pw));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  const res = await fetch('https://api.pwnedpasswords.com/range/' + hex.slice(0, 5), { headers: { 'Add-Padding': 'true' } });
  if (!res.ok) throw new Error('breach check failed');
  const line = (await res.text()).split('\n').find((l) => l.startsWith(hex.slice(5)));
  return line ? parseInt(line.split(':')[1], 10) : 0;
}
