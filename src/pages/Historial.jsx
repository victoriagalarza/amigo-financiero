import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Receipt } from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import { CATEGORIAS_GASTO, CATEGORIAS_INGRESO } from '../data/categorias';
import {
  formatearMesLargo,
  formatearMoneda,
  obtenerEtiquetaGrupoFecha,
} from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import ItemMovimiento from '../components/ItemMovimiento';
import EstadoVacio from '../components/EstadoVacio';

export default function Historial() {
  const { movimientos } = useFinanzas();
  const [hoy] = useState(() => new Date());

  const todasCategorias = useMemo(() => {
    const nombres = new Set([
      ...CATEGORIAS_GASTO.map((c) => c.nombre),
      ...CATEGORIAS_INGRESO.map((c) => c.nombre),
    ]);
    return Array.from(nombres);
  }, []);

  const mesesDisponibles = useMemo(() => {
    const mapa = new Map();
    for (const mov of movimientos) {
      if (typeof mov.fecha === 'string' && mov.fecha.length >= 7) {
        const clave = mov.fecha.slice(0, 7);
        if (!mapa.has(clave)) {
          const [anio, mes] = clave.split('-').map(Number);
          mapa.set(clave, formatearMesLargo(anio, mes - 1));
        }
      }
    }
    return Array.from(mapa.entries()).sort((a, b) => b[0].localeCompare(a[0]));
  }, [movimientos]);

  const gruposPorFecha = useMemo(() => {
    const grupos = [];
    const indicePorFecha = new Map();

    for (const mov of movimientos) {
      const clave = mov.fecha || '';
      if (!indicePorFecha.has(clave)) {
        const grupo = {
          fechaISO: clave,
          etiqueta: obtenerEtiquetaGrupoFecha(clave, hoy),
          items: [],
        };
        indicePorFecha.set(clave, grupo);
        grupos.push(grupo);
      }
      indicePorFecha.get(clave).items.push(mov);
    }

    return grupos;
  }, [movimientos, hoy]);

  const resumenMostrado = useMemo(() => {
    let totalIngresos = 0;
    let totalGastos = 0;
    for (const mov of movimientos) {
      const monto = Number(mov.monto) || 0;
      if (mov.tipo === 'ingreso') {
        totalIngresos += monto;
      } else if (mov.tipo === 'gasto') {
        totalGastos += monto;
      }
    }
    return {
      cantidad: movimientos.length,
      totalIngresos,
      totalGastos,
    };
  }, [movimientos]);

  return (
    <section className="history-page">
      <EncabezadoPagina
        titulo="Historial de movimientos"
        subtitulo="Consulta, busca y organiza todos tus ingresos y gastos."
        accion={
          <Link to="/registrar" className="btn-primary">
            <Plus size={18} />
            <span>Agregar movimiento</span>
          </Link>
        }
      />

      {/* Barra superior de búsqueda y filtros (maquetación) */}
      <div className="card filters-bar">
        <div className="search-input-wrapper">
          <Search size={18} className="search-input-icon" aria-hidden="true" />
          <input
            type="search"
            placeholder="Buscar por descripción..."
            aria-label="Buscar movimientos"
            className="form-control search-input"
          />
        </div>

        <select aria-label="Filtrar por tipo" className="form-control filter-select">
          <option value="todos">Todos los tipos</option>
          <option value="ingreso">Ingresos</option>
          <option value="gasto">Gastos</option>
        </select>

        <select
          aria-label="Filtrar por categoría"
          className="form-control filter-select"
        >
          <option value="todas">Todas las categorías</option>
          {todasCategorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select aria-label="Filtrar por mes" className="form-control filter-select">
          <option value="todos">Todos los meses</option>
          {mesesDisponibles.map(([clave, etiqueta]) => (
            <option key={clave} value={clave}>
              {etiqueta}
            </option>
          ))}
        </select>

        <select aria-label="Ordenar movimientos" className="form-control filter-select">
          <option value="recientes">Más recientes</option>
          <option value="antiguos">Más antiguos</option>
          <option value="mayor-monto">Mayor monto</option>
          <option value="menor-monto">Menor monto</option>
        </select>
      </div>

      {/* Lista agrupada por fecha */}
      {gruposPorFecha.length === 0 ? (
        <EstadoVacio
          icono={Receipt}
          mensaje="No hay movimientos registrados"
          descripcion="Cuando agregues tus ingresos y gastos aparecerán organizados por fecha."
          textoBoton="Registrar movimiento"
          rutaBoton="/registrar"
        />
      ) : (
        <div className="history-groups">
          {gruposPorFecha.map((grupo) => (
            <div key={grupo.fechaISO} className="history-date-group">
              <h2 className="history-date-heading">{grupo.etiqueta}</h2>
              <div className="movements-stack">
                {grupo.items.map((mov) => (
                  <ItemMovimiento key={mov.id} movimiento={mov} />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Resumen final */}
      <footer className="card history-summary-bar" aria-label="Resumen del historial">
        <div className="history-summary-item">
          <span className="history-summary-label">Movimientos mostrados</span>
          <strong className="history-summary-value">
            {resumenMostrado.cantidad}
          </strong>
        </div>
        <div className="history-summary-item">
          <span className="history-summary-label">Total ingresos</span>
          <strong className="history-summary-value ingreso">
            {formatearMoneda(resumenMostrado.totalIngresos)}
          </strong>
        </div>
        <div className="history-summary-item">
          <span className="history-summary-label">Total gastos</span>
          <strong className="history-summary-value gasto">
            {formatearMoneda(resumenMostrado.totalGastos)}
          </strong>
        </div>
      </footer>
    </section>
  );
}
