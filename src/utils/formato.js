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
export function parsearFechaLocal(fechaISO) {
  if (!fechaISO || typeof fechaISO !== 'string') return null;
  const partes = fechaISO.split('-').map(Number);
  if (partes.length !== 3 || partes.some(Number.isNaN)) return null;
  const [anio, mes, dia] = partes;
  return new Date(anio, mes - 1, dia);
}

/**
 * Convierte un objeto Date a cadena YYYY-MM-DD en hora local.
 */
export function formatearFechaISO(fecha) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const dia = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${dia}`;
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

/**
 * Devuelve el nombre del mes en español para una fecha dada (ej. "diciembre").
 */
export function obtenerNombreMes(fecha = new Date()) {
  return new Intl.DateTimeFormat('es-MX', { month: 'long' }).format(fecha);
}

/**
 * Devuelve el nombre corto de mes y año en español (ej. "dic 2026").
 */
export function formatearMesCorto(anio, mesIndex) {
  const fecha = new Date(anio, mesIndex, 1);
  return new Intl.DateTimeFormat('es-MX', {
    month: 'short',
    year: '2-digit',
  })
    .format(fecha)
    .replace('.', '');
}

/**
 * Devuelve el nombre completo de mes y año en español (ej. "diciembre de 2026").
 */
export function formatearMesLargo(anio, mesIndex) {
  const fecha = new Date(anio, mesIndex, 1);
  return new Intl.DateTimeFormat('es-MX', {
    month: 'long',
    year: 'numeric',
  }).format(fecha);
}

/**
 * Devuelve "Hoy", "Ayer" o la fecha completa en español para agrupar movimientos.
 */
export function obtenerEtiquetaGrupoFecha(fechaISO, fechaReferencia = new Date()) {
  const hoyISO = formatearFechaISO(fechaReferencia);
  const ayer = new Date(
    fechaReferencia.getFullYear(),
    fechaReferencia.getMonth(),
    fechaReferencia.getDate() - 1
  );
  const ayerISO = formatearFechaISO(ayer);

  if (fechaISO === hoyISO) return 'Hoy';
  if (fechaISO === ayerISO) return 'Ayer';
  return formatearFecha(fechaISO);
}

/**
 * Calcula los días restantes hasta una fecha YYYY-MM-DD respecto a fechaReferencia.
 */
export function calcularDiasRestantes(fechaISO, fechaReferencia = new Date()) {
  const fechaObjetivo = parsearFechaLocal(fechaISO);
  if (!fechaObjetivo) return 0;
  const hoyLimpio = new Date(
    fechaReferencia.getFullYear(),
    fechaReferencia.getMonth(),
    fechaReferencia.getDate()
  );
  const diffMs = fechaObjetivo.getTime() - hoyLimpio.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}
