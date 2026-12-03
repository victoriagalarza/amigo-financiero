import { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Target,
  PiggyBank,
  Flame,
  CheckCircle2,
  X,
  Coins,
  Sparkles,
} from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import { formatearFechaISO, formatearMoneda } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TarjetaMeta from '../components/TarjetaMeta';
import EstadoVacio from '../components/EstadoVacio';
import ModalConfirmacion from '../components/ModalConfirmacion';

function generarIdMeta() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `meta-${crypto.randomUUID()}`;
  }
  return `meta-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function ModalNuevaMeta({
  abierto,
  metasExistentes,
  fechaHoy,
  onGuardar,
  onCerrar,
}) {
  const [nombre, setNombre] = useState('');
  const [montoObjetivo, setMontoObjetivo] = useState('');
  const [fechaLimite, setFechaLimite] = useState('');
  const [montoInicial, setMontoInicial] = useState('');
  const [errores, setErrores] = useState({});

  useEffect(() => {
    if (!abierto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const limpiarError = (campo) => {
    setErrores((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const validar = () => {
    const nuevosErrores = {};
    const nombreLimpio = nombre.trim();

    if (!nombreLimpio) {
      nuevosErrores.nombre = 'El nombre de la meta es obligatorio.';
    } else if (nombreLimpio.length < 3 || nombreLimpio.length > 40) {
      nuevosErrores.nombre = 'Debe tener entre 3 y 40 caracteres.';
    } else if (
      metasExistentes.some(
        (m) => m.nombre.trim().toLowerCase() === nombreLimpio.toLowerCase()
      )
    ) {
      nuevosErrores.nombre = 'Ya existe una meta con este nombre.';
    }

    const objetivoTexto = String(montoObjetivo).trim();
    const objetivoNum = Number(objetivoTexto);
    if (!objetivoTexto) {
      nuevosErrores.montoObjetivo = 'El monto objetivo es obligatorio.';
    } else if (Number.isNaN(objetivoNum) || objetivoNum <= 0) {
      nuevosErrores.montoObjetivo = 'Ingresa un monto mayor a 0.';
    } else if (!/^\d+(\.\d{1,2})?$/.test(objetivoTexto)) {
      nuevosErrores.montoObjetivo = 'Máximo 2 decimales.';
    }

    if (!fechaLimite) {
      nuevosErrores.fechaLimite = 'La fecha límite es obligatoria.';
    } else if (fechaLimite <= fechaHoy) {
      nuevosErrores.fechaLimite = 'La fecha límite debe ser posterior a hoy.';
    }

    const inicialTexto = String(montoInicial).trim();
    if (inicialTexto !== '') {
      const inicialNum = Number(inicialTexto);
      if (Number.isNaN(inicialNum) || inicialNum < 0) {
        nuevosErrores.montoInicial = 'Debe ser mayor o igual a 0.';
      } else if (!/^\d+(\.\d{1,2})?$/.test(inicialTexto)) {
        nuevosErrores.montoInicial = 'Máximo 2 decimales.';
      } else if (
        !Number.isNaN(objetivoNum) &&
        objetivoNum > 0 &&
        inicialNum >= objetivoNum
      ) {
        nuevosErrores.montoInicial =
          'Debe ser menor que el monto objetivo.';
      }
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validar()) return;

    const inicialTexto = String(montoInicial).trim();
    onGuardar({
      id: generarIdMeta(),
      nombre: nombre.trim(),
      montoObjetivo: Number(Number(montoObjetivo).toFixed(2)),
      montoAhorrado: inicialTexto
        ? Number(Number(inicialTexto).toFixed(2))
        : 0,
      fechaLimite,
    });
  };

  return (
    <div className="modal-backdrop" onClick={onCerrar}>
      <div
        className="card modal-dialog modal-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-nueva-meta-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-row">
          <h2 id="modal-nueva-meta-titulo" className="modal-title">
            Nueva meta de ahorro
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCerrar}
            aria-label="Cerrar modal"
          >
            <X size={20} />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="meta-nombre" className="form-label">
              Nombre de la meta
            </label>
            <input
              id="meta-nombre"
              type="text"
              maxLength={40}
              value={nombre}
              onChange={(e) => {
                setNombre(e.target.value);
                limpiarError('nombre');
              }}
              placeholder="Ej. Fondo de emergencia"
              className={`form-control${errores.nombre ? ' input-error' : ''}`}
            />
            {errores.nombre && <p className="field-error">{errores.nombre}</p>}
          </div>

          <div className="form-row-two">
            <div className="form-group">
              <label htmlFor="meta-objetivo" className="form-label">
                Monto objetivo (MXN)
              </label>
              <input
                id="meta-objetivo"
                type="number"
                step="any"
                value={montoObjetivo}
                onChange={(e) => {
                  setMontoObjetivo(e.target.value);
                  limpiarError('montoObjetivo');
                }}
                placeholder="0.00"
                className={`form-control${
                  errores.montoObjetivo ? ' input-error' : ''
                }`}
              />
              {errores.montoObjetivo && (
                <p className="field-error">{errores.montoObjetivo}</p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="meta-fecha" className="form-label">
                Fecha límite
              </label>
              <input
                id="meta-fecha"
                type="date"
                value={fechaLimite}
                onChange={(e) => {
                  setFechaLimite(e.target.value);
                  limpiarError('fechaLimite');
                }}
                className={`form-control${
                  errores.fechaLimite ? ' input-error' : ''
                }`}
              />
              {errores.fechaLimite && (
                <p className="field-error">{errores.fechaLimite}</p>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="meta-inicial" className="form-label">
              Monto inicial ahorrado (opcional)
            </label>
            <input
              id="meta-inicial"
              type="number"
              step="any"
              value={montoInicial}
              onChange={(e) => {
                setMontoInicial(e.target.value);
                limpiarError('montoInicial');
              }}
              placeholder="0.00"
              className={`form-control${
                errores.montoInicial ? ' input-error' : ''
              }`}
            />
            {errores.montoInicial && (
              <p className="field-error">{errores.montoInicial}</p>
            )}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onCerrar}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              <Plus size={17} />
              <span>Guardar meta</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ModalAbonarMeta({ meta, onAbonar, onCerrar }) {
  const [monto, setMonto] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!meta) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCerrar();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [meta, onCerrar]);

  if (!meta) return null;

  const objetivo = Number(meta.montoObjetivo) || 0;
  const ahorrado = Number(meta.montoAhorrado) || 0;
  const faltante = Number(Math.max(0, objetivo - ahorrado).toFixed(2));

  const handleCompletarMeta = () => {
    setMonto(String(faltante));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const texto = String(monto).trim();
    const cantidad = Number(texto);

    if (!texto) {
      setError('Ingresa el monto a abonar.');
      return;
    }
    if (Number.isNaN(cantidad) || cantidad <= 0) {
      setError('El abono debe ser mayor a 0.');
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(texto)) {
      setError('Máximo 2 decimales.');
      return;
    }
    if (cantidad > faltante) {
      setError(
        `El abono no puede superar lo que falta (${formatearMoneda(faltante)}).`
      );
      return;
    }

    onAbonar(meta, Number(cantidad.toFixed(2)));
  };

  return (
    <div className="modal-backdrop" onClick={onCerrar}>
      <div
        className="card modal-dialog modal-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-abonar-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header-row">
          <h2 id="modal-abonar-titulo" className="modal-title">
            Abonar a {meta.nombre}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onCerrar}
            aria-label="Cerrar modal"
          >
            <X size={20} />
          </button>
        </div>

        <div className="abonar-summary-box">
          <span>Falta para completar tu meta:</span>
          <strong>{formatearMoneda(faltante)}</strong>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <div className="form-label-row">
              <label htmlFor="abono-monto" className="form-label">
                Monto del abono (MXN)
              </label>
              <button
                type="button"
                className="btn-link-inline"
                onClick={handleCompletarMeta}
              >
                <Sparkles size={14} />
                <span>Completar meta</span>
              </button>
            </div>
            <input
              id="abono-monto"
              type="number"
              step="any"
              value={monto}
              onChange={(e) => {
                setMonto(e.target.value);
                setError('');
              }}
              placeholder="0.00"
              className={`form-control${error ? ' input-error' : ''}`}
            />
            {error && <p className="field-error">{error}</p>}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={onCerrar}
            >
              Cancelar
            </button>
            <button type="submit" className="btn-primary">
              <Coins size={17} />
              <span>Guardar abono</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Metas() {
  const { metas, agregarMeta, abonarMeta, eliminarMeta, mostrarToast } =
    useFinanzas();

  const [fechaHoy] = useState(() => formatearFechaISO(new Date()));
  const [filtroTab, setFiltroTab] = useState('todas');
  const [modalNuevaAbierto, setModalNuevaAbierto] = useState(false);
  const [metaParaAbonar, setMetaParaAbonar] = useState(null);
  const [metaParaEliminar, setMetaParaEliminar] = useState(null);

  const estadisticas = useMemo(() => {
    let totalAhorrado = 0;
    let activas = 0;
    let cumplidas = 0;

    for (const meta of metas) {
      const ahorrado = Number(meta.montoAhorrado) || 0;
      const objetivo = Number(meta.montoObjetivo) || 0;
      totalAhorrado += ahorrado;
      if (objetivo > 0 && ahorrado >= objetivo) {
        cumplidas += 1;
      } else {
        activas += 1;
      }
    }

    return { totalAhorrado, activas, cumplidas };
  }, [metas]);

  const metasFiltradas = useMemo(() => {
    if (filtroTab === 'activas') {
      return metas.filter(
        (m) => (Number(m.montoAhorrado) || 0) < (Number(m.montoObjetivo) || 0)
      );
    }
    if (filtroTab === 'cumplidas') {
      return metas.filter(
        (m) =>
          (Number(m.montoObjetivo) || 0) > 0 &&
          (Number(m.montoAhorrado) || 0) >= (Number(m.montoObjetivo) || 0)
      );
    }
    return metas;
  }, [metas, filtroTab]);

  const handleCrearMeta = (nuevaMeta) => {
    agregarMeta(nuevaMeta);
    setModalNuevaAbierto(false);
    mostrarToast('Meta creada', 'exito');
  };

  const handleGuardarAbono = (meta, cantidad) => {
    const nuevoTotal = Number(
      ((Number(meta.montoAhorrado) || 0) + cantidad).toFixed(2)
    );
    const objetivo = Number(meta.montoObjetivo) || 0;

    abonarMeta(meta.id, cantidad);
    setMetaParaAbonar(null);

    if (objetivo > 0 && nuevoTotal >= objetivo) {
      mostrarToast('¡Felicidades! Cumpliste tu meta 🎉', 'exito');
    } else {
      mostrarToast('Abono registrado', 'exito');
    }
  };

  const handleConfirmarEliminar = () => {
    if (!metaParaEliminar) return;
    eliminarMeta(metaParaEliminar.id);
    setMetaParaEliminar(null);
    mostrarToast('Meta eliminada', 'exito');
  };

  return (
    <section className="goals-page">
      <EncabezadoPagina
        titulo="Metas de ahorro"
        subtitulo="Organiza tus objetivos financieros y da seguimiento a tu progreso."
        accion={
          <button
            type="button"
            className="btn-primary"
            onClick={() => setModalNuevaAbierto(true)}
          >
            <Plus size={18} />
            <span>+ Nueva meta</span>
          </button>
        }
      />

      {/* Resumen superior */}
      <div className="summary-grid">
        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Total ahorrado en metas</p>
            <p className="summary-card-value balance">
              {formatearMoneda(estadisticas.totalAhorrado)}
            </p>
            <p className="summary-card-subtext">Suma acumulada en tus metas</p>
          </div>
          <div className="summary-icon-badge balance" aria-hidden="true">
            <PiggyBank size={22} />
          </div>
        </article>

        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Metas activas</p>
            <p className="summary-card-value">{estadisticas.activas}</p>
            <p className="summary-card-subtext">En progreso actualmente</p>
          </div>
          <div className="summary-icon-badge balance" aria-hidden="true">
            <Flame size={22} />
          </div>
        </article>

        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Metas cumplidas</p>
            <p className="summary-card-value ingreso">{estadisticas.cumplidas}</p>
            <p className="summary-card-subtext">Objetivos completados al 100%</p>
          </div>
          <div className="summary-icon-badge ingreso" aria-hidden="true">
            <CheckCircle2 size={22} />
          </div>
        </article>
      </div>

      {/* Pestañas de filtro */}
      {metas.length > 0 && (
        <div className="goals-tabs" role="tablist" aria-label="Filtrar metas">
          <button
            type="button"
            role="tab"
            aria-selected={filtroTab === 'todas'}
            className={`goal-tab-btn${filtroTab === 'todas' ? ' active' : ''}`}
            onClick={() => setFiltroTab('todas')}
          >
            Todas ({metas.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filtroTab === 'activas'}
            className={`goal-tab-btn${filtroTab === 'activas' ? ' active' : ''}`}
            onClick={() => setFiltroTab('activas')}
          >
            Activas ({estadisticas.activas})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filtroTab === 'cumplidas'}
            className={`goal-tab-btn${
              filtroTab === 'cumplidas' ? ' active' : ''
            }`}
            onClick={() => setFiltroTab('cumplidas')}
          >
            Cumplidas ({estadisticas.cumplidas})
          </button>
        </div>
      )}

      {/* Cuadrícula o Estado vacío */}
      {metas.length === 0 ? (
        <EstadoVacio
          icono={Target}
          mensaje="No tienes metas de ahorro"
          descripcion="Crea tu primera meta para empezar a ahorrar hacia lo que necesitas."
          textoBoton="+ Crear primera meta"
          onAccion={() => setModalNuevaAbierto(true)}
        />
      ) : metasFiltradas.length === 0 ? (
        <EstadoVacio
          icono={Target}
          mensaje={
            filtroTab === 'cumplidas'
              ? 'Aún no tienes metas cumplidas'
              : 'No hay metas activas'
          }
          descripcion="Cambia de filtro para ver el resto de tus metas registradas."
          textoBoton="Ver todas las metas"
          onAccion={() => setFiltroTab('todas')}
        />
      ) : (
        <div className="goals-grid">
          {metasFiltradas.map((meta) => (
            <TarjetaMeta
              key={meta.id}
              meta={meta}
              onAbonar={(m) => setMetaParaAbonar(m)}
              onEliminar={(m) => setMetaParaEliminar(m)}
            />
          ))}
        </div>
      )}

      {/* Modales */}
      <ModalNuevaMeta
        key={modalNuevaAbierto ? 'nueva-abierta' : 'nueva-cerrada'}
        abierto={modalNuevaAbierto}
        metasExistentes={metas}
        fechaHoy={fechaHoy}
        onGuardar={handleCrearMeta}
        onCerrar={() => setModalNuevaAbierto(false)}
      />

      <ModalAbonarMeta
        key={metaParaAbonar ? metaParaAbonar.id : 'abonar-cerrado'}
        meta={metaParaAbonar}
        onAbonar={handleGuardarAbono}
        onCerrar={() => setMetaParaAbonar(null)}
      />

      <ModalConfirmacion
        abierto={Boolean(metaParaEliminar)}
        mensaje="¿Seguro que quieres eliminar esta meta? Esta acción no se puede deshacer."
        onConfirmar={handleConfirmarEliminar}
        onCancelar={() => setMetaParaEliminar(null)}
      />
    </section>
  );
}
