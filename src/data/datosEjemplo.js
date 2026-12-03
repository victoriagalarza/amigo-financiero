/**
 * Calcula una fecha YYYY-MM-DD restando `mesesAtras` meses a partir de `hoy`
 * y ajustando el día deseado sin desbordar el mes objetivo ni rebasar la fecha actual.
 */
function calcularFechaRelativa(hoy, mesesAtras, diaDeseado) {
  const anioBase = hoy.getFullYear();
  const mesBase = hoy.getMonth() - mesesAtras;
  const primerDiaMes = new Date(anioBase, mesBase, 1);
  const ultimoDiaMes = new Date(
    primerDiaMes.getFullYear(),
    primerDiaMes.getMonth() + 1,
    0
  ).getDate();

  let dia = Math.min(diaDeseado, ultimoDiaMes);
  if (mesesAtras === 0) {
    dia = Math.min(dia, hoy.getDate());
  }

  const fecha = new Date(
    primerDiaMes.getFullYear(),
    primerDiaMes.getMonth(),
    dia
  );

  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, '0');
  const diaStr = String(fecha.getDate()).padStart(2, '0');
  return `${anio}-${mes}-${diaStr}`;
}

/**
 * Calcula una fecha límite futura YYYY-MM-DD sumando `mesesAdelante` a partir de `hoy`.
 */
function calcularFechaFutura(hoy, mesesAdelante, diaDeseado) {
  const primerDiaMes = new Date(
    hoy.getFullYear(),
    hoy.getMonth() + mesesAdelante,
    1
  );
  const ultimoDiaMes = new Date(
    primerDiaMes.getFullYear(),
    primerDiaMes.getMonth() + 1,
    0
  ).getDate();
  const dia = Math.min(diaDeseado, ultimoDiaMes);

  const anio = primerDiaMes.getFullYear();
  const mes = String(primerDiaMes.getMonth() + 1).padStart(2, '0');
  const diaStr = String(dia).padStart(2, '0');
  return `${anio}-${mes}-${diaStr}`;
}

export function obtenerDatosEjemplo() {
  const hoy = new Date();

  const movimientos = [
    // Mes actual (mesesAtras: 0) - siempre tiene datos
    {
      id: 'mov-1',
      tipo: 'ingreso',
      monto: 2800,
      categoria: 'Beca',
      fecha: calcularFechaRelativa(hoy, 0, 1),
      descripcion: 'Depósito mensual de beca universitaria',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-2',
      tipo: 'gasto',
      monto: 145,
      categoria: 'Comida',
      fecha: calcularFechaRelativa(hoy, 0, 2),
      descripcion: 'Comida corrida cerca de CUCEI',
      metodoPago: 'Efectivo',
    },
    {
      id: 'mov-3',
      tipo: 'gasto',
      monto: 190,
      categoria: 'Transporte',
      fecha: calcularFechaRelativa(hoy, 0, 1),
      descripcion: 'Recarga tarjeta Mi Movilidad',
      metodoPago: 'Efectivo',
    },
    {
      id: 'mov-4',
      tipo: 'ingreso',
      monto: 1200,
      categoria: 'Apoyo familiar',
      fecha: calcularFechaRelativa(hoy, 0, 1),
      descripcion: 'Apoyo quincenal para gastos de escuela',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-5',
      tipo: 'gasto',
      monto: 200,
      categoria: 'Servicios',
      fecha: calcularFechaRelativa(hoy, 0, 2),
      descripcion: 'Recarga mensual plan celular Telcel',
      metodoPago: 'Débito',
    },

    // Hace 1 mes
    {
      id: 'mov-6',
      tipo: 'ingreso',
      monto: 2800,
      categoria: 'Beca',
      fecha: calcularFechaRelativa(hoy, 1, 3),
      descripcion: 'Depósito mensual de beca universitaria',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-7',
      tipo: 'ingreso',
      monto: 2400,
      categoria: 'Trabajo',
      fecha: calcularFechaRelativa(hoy, 1, 15),
      descripcion: 'Pago medio tiempo en soporte técnico',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-8',
      tipo: 'gasto',
      monto: 320,
      categoria: 'Escuela',
      fecha: calcularFechaRelativa(hoy, 1, 10),
      descripcion: 'Impresiones, engargolado y material de proyecto',
      metodoPago: 'Efectivo',
    },
    {
      id: 'mov-9',
      tipo: 'gasto',
      monto: 480,
      categoria: 'Comida',
      fecha: calcularFechaRelativa(hoy, 1, 18),
      descripcion: 'Despensa básica de la semana',
      metodoPago: 'Débito',
    },
    {
      id: 'mov-10',
      tipo: 'gasto',
      monto: 199,
      categoria: 'Entretenimiento',
      fecha: calcularFechaRelativa(hoy, 1, 22),
      descripcion: 'Plan estudiante música y boletos de cine',
      metodoPago: 'Crédito',
    },

    // Hace 2 meses
    {
      id: 'mov-11',
      tipo: 'ingreso',
      monto: 2400,
      categoria: 'Trabajo',
      fecha: calcularFechaRelativa(hoy, 2, 15),
      descripcion: 'Pago quincenal de trabajo medio tiempo',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-12',
      tipo: 'ingreso',
      monto: 1500,
      categoria: 'Apoyo familiar',
      fecha: calcularFechaRelativa(hoy, 2, 5),
      descripcion: 'Apoyo familiar para colegiatura y pasajes',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-13',
      tipo: 'gasto',
      monto: 650,
      categoria: 'Ropa',
      fecha: calcularFechaRelativa(hoy, 2, 12),
      descripcion: 'Tenis cómodos para ir a clases',
      metodoPago: 'Crédito',
    },
    {
      id: 'mov-14',
      tipo: 'gasto',
      monto: 240,
      categoria: 'Transporte',
      fecha: calcularFechaRelativa(hoy, 2, 20),
      descripcion: 'Viajes en camión y Mi Macro Periférico',
      metodoPago: 'Efectivo',
    },
    {
      id: 'mov-15',
      tipo: 'gasto',
      monto: 285,
      categoria: 'Salud',
      fecha: calcularFechaRelativa(hoy, 2, 25),
      descripcion: 'Consulta médica y medicamento en farmacia',
      metodoPago: 'Débito',
    },

    // Hace 3 meses
    {
      id: 'mov-16',
      tipo: 'ingreso',
      monto: 2800,
      categoria: 'Beca',
      fecha: calcularFechaRelativa(hoy, 3, 2),
      descripcion: 'Depósito de beca de manutención',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-17',
      tipo: 'gasto',
      monto: 890,
      categoria: 'Escuela',
      fecha: calcularFechaRelativa(hoy, 3, 9),
      descripcion: 'Libros de programación y cuadernos',
      metodoPago: 'Débito',
    },
    {
      id: 'mov-18',
      tipo: 'gasto',
      monto: 450,
      categoria: 'Servicios',
      fecha: calcularFechaRelativa(hoy, 3, 14),
      descripcion: 'Cooperación internet de casa y luz',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-19',
      tipo: 'gasto',
      monto: 310,
      categoria: 'Comida',
      fecha: calcularFechaRelativa(hoy, 3, 24),
      descripcion: 'Tacos y café con compañeros después de examen',
      metodoPago: 'Efectivo',
    },

    // Hace 4 meses
    {
      id: 'mov-20',
      tipo: 'ingreso',
      monto: 2200,
      categoria: 'Trabajo',
      fecha: calcularFechaRelativa(hoy, 4, 16),
      descripcion: 'Proyecto freelance de página web sencilla',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-21',
      tipo: 'gasto',
      monto: 350,
      categoria: 'Entretenimiento',
      fecha: calcularFechaRelativa(hoy, 4, 19),
      descripcion: 'Salida de fin de semana y snacks',
      metodoPago: 'Débito',
    },
    {
      id: 'mov-22',
      tipo: 'gasto',
      monto: 220,
      categoria: 'Otros',
      fecha: calcularFechaRelativa(hoy, 4, 27),
      descripcion: 'Regalo de cumpleaños para amigo',
      metodoPago: 'Efectivo',
    },

    // Hace 5 meses (completa ventana de últimos 6 meses)
    {
      id: 'mov-23',
      tipo: 'ingreso',
      monto: 2800,
      categoria: 'Beca',
      fecha: calcularFechaRelativa(hoy, 5, 4),
      descripcion: 'Depósito mensual de beca universitaria',
      metodoPago: 'Transferencia',
    },
    {
      id: 'mov-24',
      tipo: 'ingreso',
      monto: 900,
      categoria: 'Otros',
      fecha: calcularFechaRelativa(hoy, 5, 18),
      descripcion: 'Venta de calculadora científica usada',
      metodoPago: 'Efectivo',
    },
    {
      id: 'mov-25',
      tipo: 'gasto',
      monto: 540,
      categoria: 'Comida',
      fecha: calcularFechaRelativa(hoy, 5, 11),
      descripcion: 'Despensa mensual y lonches para la universidad',
      metodoPago: 'Débito',
    },
    {
      id: 'mov-26',
      tipo: 'gasto',
      monto: 260,
      categoria: 'Transporte',
      fecha: calcularFechaRelativa(hoy, 5, 23),
      descripcion: 'Recarga de transporte y traslado nocturno',
      metodoPago: 'Efectivo',
    },
  ];

  // Ordenar del más reciente al más antiguo
  movimientos.sort((a, b) => b.fecha.localeCompare(a.fecha));

  const metas = [
    {
      id: 'meta-1',
      nombre: 'Laptop nueva',
      montoObjetivo: 16000,
      montoAhorrado: 6500,
      fechaLimite: calcularFechaFutura(hoy, 6, 15),
    },
    {
      id: 'meta-2',
      nombre: 'Viaje de vacaciones',
      montoObjetivo: 7500,
      montoAhorrado: 2800,
      fechaLimite: calcularFechaFutura(hoy, 4, 20),
    },
  ];

  return { movimientos, metas };
}
