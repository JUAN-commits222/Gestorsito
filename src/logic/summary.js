export const totals = rows => {
  const total = rows.reduce((acc, r) => acc + r.monto, 0);
  const avg = rows.length ? total / rows.length : 0;
  return { total, avg };
};

export const byCategory = rows => {
  const map = {};
  for (const r of rows) {
    map[r.categoria] = (map[r.categoria] ?? 0) + r.monto;
  }
  return Object.entries(map)
    .sort((a, b) => b[1] - a[1]) 
    .map(([categoria, monto]) => ({ categoria, monto }));
};
