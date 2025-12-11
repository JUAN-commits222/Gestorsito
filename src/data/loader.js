export const normalize = rows => {
  if (!Array.isArray(rows)) throw new Error("Dataset inválido");
  return rows.map(r => {
    const categoria = typeof r.categoria === "string" ? r.categoria : "sin-categoria";
    const monto = Number(r.monto);
    if (isNaN(monto) || monto < 0) throw new Error("Monto inválido");
    return { categoria, monto };
  });
};
