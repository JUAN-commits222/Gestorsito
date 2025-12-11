export const renderReport = ({ total, avg, byCat, meta }) => {
  const fmt = n => new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP" }).format(n);
  let out = "=== REPORTE DE VENTAS ===\n";
  out += `Fecha de ejecución: ${meta.fecha}\n`;
  out += `Registros procesados: ${meta.registros}\n`;
  out += "Totales:\n";
  out += `- Total general: ${fmt(total)}\n`;
  out += `- Promedio por registro: ${fmt(avg)}\n`;
  out += "Por categoría (desc):\n";
  byCat.forEach((c, i) => {
    out += `${i+1}) ${c.categoria}: ${fmt(c.monto)}\n`;
  });
  return out;
};
