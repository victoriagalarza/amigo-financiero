import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { obtenerDatosEjemplo } from '../data/datosEjemplo';
import Toast from '../components/Toast';

const STORAGE_MOVIMIENTOS_KEY = 'amigo_financiero_movimientos';
const STORAGE_METAS_KEY = 'amigo_financiero_metas';
const STORAGE_NOMBRE_KEY = 'amigo_financiero_nombre';
const STORAGE_PRESUPUESTO_KEY = 'amigo_financiero_presupuesto';

const FinanzasContext = createContext(null);

function leerStorage(clave, respaldo) {
  try {
    const guardado = localStorage.getItem(clave);
    if (!guardado) return respaldo;
    const parseado = JSON.parse(guardado);
    return Array.isArray(parseado) ? parseado : respaldo;
  } catch {
    return respaldo;
  }
}

export function FinanzasProvider({ children }) {
  const [movimientos, setMovimientos] = useState(() => {
    const ejemplo = obtenerDatosEjemplo().movimientos;
    const guardado = leerStorage(STORAGE_MOVIMIENTOS_KEY, null);
    return guardado !== null ? guardado : ejemplo;
  });

  const [metas, setMetas] = useState(() => {
    const ejemplo = obtenerDatosEjemplo().metas;
    const guardado = leerStorage(STORAGE_METAS_KEY, null);
    return guardado !== null ? guardado : ejemplo;
  });

  const [nombreUsuario, setNombreUsuario] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_NOMBRE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [presupuestoMensual, setPresupuestoMensual] = useState(() => {
    try {
      const guardado = localStorage.getItem(STORAGE_PRESUPUESTO_KEY);
      if (!guardado) return null;
      const numero = Number(guardado);
      return !Number.isNaN(numero) && numero > 0 ? numero : null;
    } catch {
      return null;
    }
  });

  const [toast, setToast] = useState(null);

  const mostrarToast = useCallback((mensaje, tipo = 'exito') => {
    setToast({
      id: Date.now(),
      mensaje,
      tipo,
    });
  }, []);

  const cerrarToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const temporizador = setTimeout(() => {
      setToast(null);
    }, 3000);
    return () => clearTimeout(temporizador);
  }, [toast]);

  useEffect(() => {
    localStorage.setItem(STORAGE_MOVIMIENTOS_KEY, JSON.stringify(movimientos));
  }, [movimientos]);

  useEffect(() => {
    localStorage.setItem(STORAGE_METAS_KEY, JSON.stringify(metas));
  }, [metas]);

  useEffect(() => {
    localStorage.setItem(STORAGE_NOMBRE_KEY, nombreUsuario);
  }, [nombreUsuario]);

  useEffect(() => {
    if (presupuestoMensual && presupuestoMensual > 0) {
      localStorage.setItem(
        STORAGE_PRESUPUESTO_KEY,
        String(presupuestoMensual)
      );
    } else {
      localStorage.removeItem(STORAGE_PRESUPUESTO_KEY);
    }
  }, [presupuestoMensual]);

  const agregarMovimiento = (nuevoMovimiento) => {
    const movimientoConId = {
      ...nuevoMovimiento,
      id: nuevoMovimiento.id || `mov-${Date.now()}`,
      monto: Number(nuevoMovimiento.monto) || 0,
    };
    setMovimientos((prev) =>
      [movimientoConId, ...prev].sort((a, b) => b.fecha.localeCompare(a.fecha))
    );
  };

  const editarMovimiento = (id, datosActualizados) => {
    setMovimientos((prev) =>
      prev
        .map((mov) =>
          mov.id === id
            ? {
                ...mov,
                ...datosActualizados,
                id,
                monto: Number(datosActualizados.monto ?? mov.monto) || 0,
              }
            : mov
        )
        .sort((a, b) => b.fecha.localeCompare(a.fecha))
    );
  };

  const eliminarMovimiento = (id) => {
    setMovimientos((prev) => prev.filter((mov) => mov.id !== id));
  };

  const agregarMeta = (nuevaMeta) => {
    const metaConId = {
      ...nuevaMeta,
      id: nuevaMeta.id || `meta-${Date.now()}`,
      montoObjetivo: Number(nuevaMeta.montoObjetivo) || 0,
      montoAhorrado: Number(nuevaMeta.montoAhorrado) || 0,
    };
    setMetas((prev) => [...prev, metaConId]);
  };

  const abonarMeta = (id, monto) => {
    const cantidad = Number(monto) || 0;
    if (cantidad <= 0) return;
    setMetas((prev) =>
      prev.map((meta) =>
        meta.id === id
          ? {
              ...meta,
              montoAhorrado: Number((meta.montoAhorrado + cantidad).toFixed(2)),
            }
          : meta
      )
    );
  };

  const eliminarMeta = (id) => {
    setMetas((prev) => prev.filter((meta) => meta.id !== id));
  };

  const restablecerDatos = () => {
    const { movimientos: movsEjemplo, metas: metasEjemplo } =
      obtenerDatosEjemplo();
    setMovimientos(movsEjemplo);
    setMetas(metasEjemplo);
    localStorage.setItem(STORAGE_MOVIMIENTOS_KEY, JSON.stringify(movsEjemplo));
    localStorage.setItem(STORAGE_METAS_KEY, JSON.stringify(metasEjemplo));
  };

  const borrarTodosLosDatos = () => {
    setMovimientos([]);
    setMetas([]);
    setNombreUsuario('');
    setPresupuestoMensual(null);
    localStorage.setItem(STORAGE_MOVIMIENTOS_KEY, JSON.stringify([]));
    localStorage.setItem(STORAGE_METAS_KEY, JSON.stringify([]));
    localStorage.removeItem(STORAGE_NOMBRE_KEY);
    localStorage.removeItem(STORAGE_PRESUPUESTO_KEY);
  };

  const actualizarNombreUsuario = (nuevoNombre) => {
    setNombreUsuario(String(nuevoNombre || '').trim());
  };

  const actualizarPresupuestoMensual = (nuevoPresupuesto) => {
    if (nuevoPresupuesto === null || nuevoPresupuesto === '') {
      setPresupuestoMensual(null);
      return;
    }
    const numero = Number(nuevoPresupuesto);
    setPresupuestoMensual(
      !Number.isNaN(numero) && numero > 0 ? Number(numero.toFixed(2)) : null
    );
  };

  const [prefijoMesActual] = useState(() => {
    const hoy = new Date();
    return `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(
      2,
      '0'
    )}`;
  });

  const resumen = useMemo(() => {

    let totalIngresos = 0;
    let totalGastos = 0;
    let ingresosMesActual = 0;
    let gastosMesActual = 0;

    for (const mov of movimientos) {
      const monto = Number(mov.monto) || 0;
      const esMesActual =
        typeof mov.fecha === 'string' && mov.fecha.startsWith(prefijoMesActual);

      if (mov.tipo === 'ingreso') {
        totalIngresos += monto;
        if (esMesActual) ingresosMesActual += monto;
      } else if (mov.tipo === 'gasto') {
        totalGastos += monto;
        if (esMesActual) gastosMesActual += monto;
      }
    }

    return {
      totalIngresos,
      totalGastos,
      balance: totalIngresos - totalGastos,
      ingresosMesActual,
      gastosMesActual,
    };
  }, [movimientos, prefijoMesActual]);

  const value = {
    movimientos,
    metas,
    nombreUsuario,
    presupuestoMensual,
    ...resumen,
    agregarMovimiento,
    editarMovimiento,
    eliminarMovimiento,
    agregarMeta,
    abonarMeta,
    eliminarMeta,
    restablecerDatos,
    borrarTodosLosDatos,
    actualizarNombreUsuario,
    actualizarPresupuestoMensual,
    mostrarToast,
  };

  return (
    <FinanzasContext.Provider value={value}>
      {children}
      <Toast toast={toast} onCerrar={cerrarToast} />
    </FinanzasContext.Provider>
  );
}

export function useFinanzas() {
  const context = useContext(FinanzasContext);
  if (!context) {
    throw new Error('useFinanzas debe usarse dentro de un FinanzasProvider');
  }
  return context;
}
