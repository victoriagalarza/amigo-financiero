import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, Search, RotateCcw, SearchX } from 'lucide-react';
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

function normalizarTexto(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function Historial() {
  const { movimientos } = useFinanzas();
  const [searchParams, setSearchParams] = useSearchParams();
  const [hoy] = useState(() => new Date());

  const categoriaQuery = searchParams.get('categoria');

  const [busqueda, setBusqueda] = useState('');
  const [tipoFiltro, setTipoFiltro] = useState('todos');
  const [categoriaFiltro, setCategoriaFiltro] = useState(
    () => categoriaQuery || 'todas'
  );
  const [mesFiltro, setMesFiltro] = useState('todos');
  const [orden, setOrden] = useState('recientes');

  const categoriasDisponibles = useMemo(() => {
    if (tipoFiltro === 'ingreso') {
      return CATEGORIAS_INGRESO.map((c) => c.nombre);
    }
    if (tipoFiltro === 'gasto') {
      return CATEGORIAS_GASTO.map((c) => c.nombre);
    }
    const nombres = new Set([
      ...CATEGORIAS_GASTO.map((c) => c.nombre),
      ...CATEGORIAS_INGRESO.map((c) => c.nombre),
    ]);
    return Array.from(nombres);
  }, [tipoFiltro]);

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

  const handleCambiarTipo = (nuevoTipo) => {
    setTipoFiltro(nuevoTipo);
    setCategoriaFiltro('todas');
    if (searchParams.has('categoria')) {
      setSearchParams({});
    }
  };

  const handleCambiarCategoria = (nuevaCategoria) => {
    setCategoriaFiltro(nuevaCategoria);
    if (nuevaCategoria === 'todas') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: nuevaCategoria });
    }
  };

  const limpiarFiltros = () => {
    setBusqueda('');
    setTipoFiltro('todos');
    setCategoriaFiltro('todas');
    setMesFiltro('todos');
    setOrden('recientes');
    if (searchParams.has('categoria')) {
      setSearchParams({});
    }
  };

  const hayFiltrosActivos =
    busqueda.trim() !== '' ||
    tipoFiltro !== 'todos' ||
    categoriaFiltro !== 'todas' ||
    mesFiltro !== 'todos' ||
    orden !== 'recientes';

  const movimientosFiltrados = useMemo(() => {
    const consulta = normalizarTexto(busqueda.trim());

    const filtrados = movimientos.filter((mov) => {
      if (tipoFiltro !== 'todos' && mov.tipo !== tipoFiltro) {
        return false;
      }
      if (
        categoriaFiltro !== 'todas' &&
        mov.categoria !== categoriaFiltro
      ) {
        return false;
      }
      if (
        mesFiltro !== 'todos' &&
        (typeof mov.fecha !== 'string' || !mov.fecha.startsWith(mesFiltro))
      ) {
        return false;
      }
      if (consulta && !normalizarTexto(mov.descripcion).includes(consulta)) {
        return false;
      }
      return true;
    });

    return [...filtrados].sort((a, b) => {
      if (orden === 'antiguos') {
        return (a.fecha || '').localeCompare(b.fecha || '');
      }
      if (orden === 'mayor-monto') {
        return (Number(b.monto) || 0) - (Number(a.monto) || 0);
      }
      if (orden === 'menor-monto') {
        return (Number(a.monto) || 0) - (Number(b.monto) || 0);
      }
      return (b.fecha || '').localeCompare(a.fecha || '');
    });
  }, [movimientos, busqueda, tipoFiltro, categoriaFiltro, mesFiltro, orden]);

  const agruparPorFecha = orden === 'recientes' || orden === 'antiguos';

  const gruposPorFecha = useMemo(() => {
    if (!agruparPorFecha) return [];
    const grupos = [];
    const indicePorFecha = new Map();

    for (const mov of movimientosFiltrados) {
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
  }, [movimientosFiltrados, agruparPorFecha, hoy]);

  const resumenMostrado = useMemo(() => {
    let totalIngresos = 0;
    let totalGastos = 0;
    for (const mov of movimientosFiltrados) {
      const monto = Number(mov.monto) || 0;
      if (mov.tipo === 'ingreso') {
        totalIngresos += monto;
      } else if (mov.tipo === 'gasto') {
        totalGastos += monto;
      }
    }
    return {
      cantidad: movimientosFiltrados.length,
      totalIngresos,
      totalGastos,
    };
  }, [movimientosFiltrados]);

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

      {/* Barra superior de búsqueda y filtros */}
      <div className="card filters-container">
        <div className="filters-bar">
          <div className="search-input-wrapper">
            <Search size={18} className="search-input-icon" aria-hidden="true" />
            <input
              type="search"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Buscar por descripción..."
              aria-label="Buscar movimientos"
              className="form-control search-input"
            />
          </div>

          <select
            value={tipoFiltro}
            onChange={(e) => handleCambiarTipo(e.target.value)}
            aria-label="Filtrar por tipo"
            className="form-control filter-select"
          >
            <option value="todos">Todos</option>
            <option value="ingreso">Ingresos</option>
            <option value="gasto">Gastos</option>
          </select>

          <select
            value={categoriaFiltro}
            onChange={(e) => handleCambiarCategoria(e.target.value)}
            aria-label="Filtrar por categoría"
            className="form-control filter-select"
          >
            <option value="todas">Todas las categorías</option>
            {categoriasDisponibles.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={mesFiltro}
            onChange={(e) => setMesFiltro(e.target.value)}
            aria-label="Filtrar por mes"
            className="form-control filter-select"
          >
            <option value="todos">Todos</option>
            {mesesDisponibles.map(([clave, etiqueta]) => (
              <option key={clave} value={clave}>
                {etiqueta}
              </option>
            ))}
          </select>

          <select
            value={orden}
            onChange={(e) => setOrden(e.target.value)}
            aria-label="Ordenar movimientos"
            className="form-control filter-select"
          >
            <option value="recientes">Más recientes</option>
            <option value="antiguos">Más antiguos</option>
            <option value="mayor-monto">Monto mayor</option>
            <option value="menor-monto">Monto menor</option>
          </select>
        </div>

        <div className="filters-actions-row">
          <button
            type="button"
            onClick={limpiarFiltros}
            disabled={!hayFiltrosActivos}
            className="btn-secondary btn-sm"
          >
            <RotateCcw size={15} />
            <span>Limpiar filtros</span>
          </button>
        </div>
      </div>

      {/* Lista de movimientos */}
      {movimientosFiltrados.length === 0 ? (
        <EstadoVacio
          icono={SearchX}
          mensaje="No se encontraron movimientos"
          descripcion={
            hayFiltrosActivos
              ? 'Prueba cambiando o limpiando los filtros aplicados.'
              : 'Cuando registres ingresos o gastos aparecerán aquí.'
          }
          textoBoton={hayFiltrosActivos ? 'Limpiar filtros' : 'Registrar movimiento'}
          rutaBoton={hayFiltrosActivos ? undefined : '/registrar'}
          onAccion={hayFiltrosActivos ? limpiarFiltros : undefined}
        />
      ) : agruparPorFecha ? (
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
      ) : (
        <div className="movements-stack">
          {movimientosFiltrados.map((mov) => (
            <ItemMovimiento key={mov.id} movimiento={mov} />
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
