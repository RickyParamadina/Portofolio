export function formatMonth(v) {
  const m = /^(\d{4})-(\d{2})$/.exec(v || '');
  if (!m) return v || '';
  return new Date(Number(m[1]), Number(m[2]) - 1, 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export const initialsOf = (name) =>
  (name || '').trim().split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || 'ME';
