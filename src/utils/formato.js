const formateadorMXN = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formatea una cantidad numérica en pesos mexicanos (ej. $1,250.00).
 */
export function formatearMoneda(monto) {
  const numero = Number(monto) || 0;
  return formateadorMXN.format(numero);
}

/**
 * Convierte una cadena YYYY-MM-DD a objeto Date en hora local
 * para evitar desfases de un día por conversión UTC.
 */
function parsearFechaLocal(fechaISO) {
  if (!fechaISO || typeof fechaISO !== 'string') return null;
  const partes = fechaISO.split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
  const [anio, mes, dia] = partes;
  return new Date(anio, mes - 1, dia);
}

/**
 * Formatea una fecha YYYY-MM-DD en español largo (ej. 2 de diciembre de 2026).
 */
export function formatearFecha(fechaISO) {
  const fecha = parsearFechaLocal(fechaISO);
  if (!fecha) return fechaISO || '';
  return new Intl.DateTimeFormat('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(fecha);
}

/**
 * Formatea una fecha YYYY-MM-DD en español corto (ej. 02 dic 2026).
 */
export function formatearFechaCorta(fechaISO) {
  const fecha = parsearFechaLocal(fechaISO);
  if (!fecha) return fechaISO || '';
  return new Intl.DateTimeFormat('es-MX', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(fecha);
}
