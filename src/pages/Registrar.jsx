import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  Save,
  X,
  AlertTriangle,
  SearchX,
} from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import {
  CATEGORIAS_GASTO,
  CATEGORIAS_INGRESO,
  METODOS_PAGO,
} from '../data/categorias';
import { formatearFechaISO } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import EstadoVacio from '../components/EstadoVacio';

const MAX_DESCRIPCION = 100;
const MIN_DESCRIPCION = 3;
const MAX_MONTO = 1000000;

function generarIdMovimiento() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `mov-${crypto.randomUUID()}`;
  }
  return `mov-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function FormularioMovimiento({ movimientoInicial, esEdicion, fechaHoy }) {
  const navigate = useNavigate();
  const {
    balance,
    presupuestoMensual,
    gastosMesActual,
    agregarMovimiento,
    editarMovimiento,
    mostrarToast,
  } = useFinanzas();

  const [tipo, setTipo] = useState(movimientoInicial?.tipo || 'gasto');
  const [monto, setMonto] = useState(
    movimientoInicial ? String(movimientoInicial.monto) : ''
  );
  const [categoria, setCategoria] = useState(
    movimientoInicial?.categoria || ''
  );
  const [fecha, setFecha] = useState(movimientoInicial?.fecha || fechaHoy);
  const [metodoPago, setMetodoPago] = useState(
    movimientoInicial?.metodoPago || 'Efectivo'
  );
  const [descripcion, setDescripcion] = useState(
    movimientoInicial?.descripcion || ''
  );
  const [errores, setErrores] = useState({});

  const categoriasDisponibles =
    tipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_GASTO;

  const limpiarError = (campo) => {
    setErrores((prev) => {
      if (!prev[campo]) return prev;
      const copia = { ...prev };
      delete copia[campo];
      return copia;
    });
  };

  const handleCambiarTipo = (nuevoTipo) => {
    if (nuevoTipo === tipo) return;
    setTipo(nuevoTipo);
    setCategoria('');
    limpiarError('categoria');
  };

  const validarFormulario = () => {
    const nuevosErrores = {};
    const montoTexto = String(monto).trim();
    const montoNumero = Number(montoTexto);

    if (!montoTexto) {
      nuevosErrores.monto = 'El monto es obligatorio.';
    } else if (Number.isNaN(montoNumero) || montoNumero <= 0) {
      nuevosErrores.monto = 'Ingresa un número mayor a 0.';
    } else if (!/^\d+(\.\d{1,2})?$/.test(montoTexto)) {
      nuevosErrores.monto = 'El monto puede tener máximo 2 decimales.';
    } else if (montoNumero > MAX_MONTO) {
      nuevosErrores.monto = 'El monto máximo permitido es $1,000,000.00.';
    }

    if (!categoria) {
      nuevosErrores.categoria = 'Selecciona una categoría.';
    }

    if (!fecha) {
      nuevosErrores.fecha = 'La fecha es obligatoria.';
    } else if (fecha > fechaHoy) {
      nuevosErrores.fecha = 'La fecha no puede ser posterior a hoy.';
    }

    const descLimpia = descripcion.trim();
    if (!descLimpia) {
      nuevosErrores.descripcion = 'La descripción es obligatoria.';
    } else if (
      descLimpia.length < MIN_DESCRIPCION ||
      descLimpia.length > MAX_DESCRIPCION
    ) {
      nuevosErrores.descripcion = `La descripción debe tener entre ${MIN_DESCRIPCION} y ${MAX_DESCRIPCION} caracteres.`;
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validarFormulario()) return;

    const datosMovimiento = {
      tipo,
      monto: Number(Number(monto).toFixed(2)),
      categoria,
      fecha,
      metodoPago,
      descripcion: descripcion.trim(),
    };

    if (esEdicion && movimientoInicial) {
      editarMovimiento(movimientoInicial.id, datosMovimiento);
    } else {
      agregarMovimiento({
        ...datosMovimiento,
        id: generarIdMovimiento(),
      });
    }

    const prefijoMesActual = fechaHoy.slice(0, 7);
    let gastosMesProyectados = gastosMesActual;
    if (
      esEdicion &&
      movimientoInicial?.tipo === 'gasto' &&
      typeof movimientoInicial.fecha === 'string' &&
      movimientoInicial.fecha.startsWith(prefijoMesActual)
    ) {
      gastosMesProyectados -= Number(movimientoInicial.monto) || 0;
    }
    if (
      datosMovimiento.tipo === 'gasto' &&
      datosMovimiento.fecha.startsWith(prefijoMesActual)
    ) {
      gastosMesProyectados += datosMovimiento.monto;
    }

    if (
      datosMovimiento.tipo === 'gasto' &&
      datosMovimiento.fecha.startsWith(prefijoMesActual) &&
      presupuestoMensual &&
      presupuestoMensual > 0 &&
      gastosMesProyectados > presupuestoMensual
    ) {
      mostrarToast(
        'Movimiento guardado. ¡Atención! Superaste tu presupuesto mensual',
        'advertencia'
      );
    } else {
      mostrarToast('Movimiento guardado correctamente', 'exito');
    }

    navigate('/historial');
  };

  const montoNumerico = Number(monto);
  const mostrarAdvertenciaBalance =
    tipo === 'gasto' &&
    String(monto).trim() !== '' &&
    !Number.isNaN(montoNumerico) &&
    montoNumerico > 0 &&
    montoNumerico > balance;

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      {/* Selector tipo Ingreso / Gasto */}
      <div className="form-group">
        <span className="form-label">Tipo de movimiento</span>
        <div
          className="type-toggle-grid"
          role="group"
          aria-label="Tipo de movimiento"
        >
          <button
            type="button"
            className={`type-toggle-btn ingreso${
              tipo === 'ingreso' ? ' active' : ''
            }`}
            onClick={() => handleCambiarTipo('ingreso')}
          >
            <TrendingUp size={20} />
            <span>Ingreso</span>
          </button>
          <button
            type="button"
            className={`type-toggle-btn gasto${
              tipo === 'gasto' ? ' active' : ''
            }`}
            onClick={() => handleCambiarTipo('gasto')}
          >
            <TrendingDown size={20} />
            <span>Gasto</span>
          </button>
        </div>
      </div>

      {/* Campo de monto grande con signo $ */}
      <div className="form-group">
        <label htmlFor="monto" className="form-label">
          Monto (MXN)
        </label>
        <div
          className={`amount-input-wrapper${
            errores.monto ? ' input-error' : ''
          }`}
        >
          <span className="amount-currency-prefix">$</span>
          <input
            id="monto"
            type="number"
            step="any"
            value={monto}
            onChange={(e) => {
              setMonto(e.target.value);
              limpiarError('monto');
            }}
            placeholder="0.00"
            className="amount-input"
            aria-invalid={Boolean(errores.monto)}
          />
        </div>
        {errores.monto && <p className="field-error">{errores.monto}</p>}

        {mostrarAdvertenciaBalance && (
          <div className="warning-banner" role="alert">
            <AlertTriangle size={18} aria-hidden="true" />
            <span>Este gasto es mayor a tu balance disponible</span>
          </div>
        )}
      </div>

      {/* Categorías como chips con ícono y color */}
      <div className="form-group">
        <span className="form-label">Categoría</span>
        <div className="category-chips-grid">
          {categoriasDisponibles.map((cat) => {
            const Icono = cat.icono;
            const activa = categoria === cat.nombre;
            return (
              <button
                key={cat.nombre}
                type="button"
                onClick={() => {
                  setCategoria(cat.nombre);
                  limpiarError('categoria');
                }}
                className={`category-chip${activa ? ' active' : ''}`}
                style={
                  activa
                    ? {
                        borderColor: cat.color,
                        backgroundColor: `${cat.color}18`,
                        color: cat.color,
                      }
                    : undefined
                }
              >
                <span
                  className="category-chip-icon"
                  style={{ backgroundColor: cat.color }}
                >
                  <Icono size={15} />
                </span>
                <span className="category-chip-label">{cat.nombre}</span>
              </button>
            );
          })}
        </div>
        {errores.categoria && <p className="field-error">{errores.categoria}</p>}
      </div>

      {/* Fecha y método de pago */}
      <div className="form-row-two">
        <div className="form-group">
          <label htmlFor="fecha" className="form-label">
            Fecha
          </label>
          <input
            id="fecha"
            type="date"
            max={fechaHoy}
            value={fecha}
            onChange={(e) => {
              setFecha(e.target.value);
              limpiarError('fecha');
            }}
            className={`form-control${errores.fecha ? ' input-error' : ''}`}
            aria-invalid={Boolean(errores.fecha)}
          />
          {errores.fecha && <p className="field-error">{errores.fecha}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="metodoPago" className="form-label">
            Método de pago
          </label>
          <select
            id="metodoPago"
            value={metodoPago}
            onChange={(e) => setMetodoPago(e.target.value)}
            className="form-control"
          >
            {METODOS_PAGO.map((metodo) => (
              <option key={metodo} value={metodo}>
                {metodo}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Descripción con contador de caracteres (máximo 100) */}
      <div className="form-group">
        <div className="form-label-row">
          <label htmlFor="descripcion" className="form-label">
            Descripción
          </label>
          <span className="char-counter">
            {descripcion.length} / {MAX_DESCRIPCION}
          </span>
        </div>
        <textarea
          id="descripcion"
          rows={3}
          maxLength={MAX_DESCRIPCION}
          value={descripcion}
          onChange={(e) => {
            setDescripcion(e.target.value);
            limpiarError('descripcion');
          }}
          placeholder="Ej. Comida corrida cerca de CUCEI"
          className={`form-control form-textarea${
            errores.descripcion ? ' input-error' : ''
          }`}
          aria-invalid={Boolean(errores.descripcion)}
        />
        {errores.descripcion && (
          <p className="field-error">{errores.descripcion}</p>
        )}
      </div>

      {/* Botones Guardar y Cancelar */}
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          <Save size={18} />
          <span>Guardar</span>
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate(-1)}
        >
          <X size={18} />
          <span>Cancelar</span>
        </button>
      </div>
    </form>
  );
}

export default function Registrar() {
  const { id } = useParams();
  const { movimientos } = useFinanzas();
  const [fechaHoy] = useState(() => formatearFechaISO(new Date()));

  const esEdicion = Boolean(id);
  const movimientoInicial = esEdicion
    ? movimientos.find((mov) => mov.id === id)
    : null;

  if (esEdicion && !movimientoInicial) {
    return (
      <section className="register-page">
        <EncabezadoPagina
          titulo="Editar movimiento"
          subtitulo="No se encontró el movimiento solicitado."
        />
        <EstadoVacio
          icono={SearchX}
          mensaje="Movimiento no encontrado"
          descripcion="El registro que intentas editar no existe o fue eliminado."
          textoBoton="Volver al historial"
          rutaBoton="/historial"
        />
      </section>
    );
  }

  return (
    <section className="register-page">
      <EncabezadoPagina
        titulo={esEdicion ? 'Editar movimiento' : 'Registrar movimiento'}
        subtitulo={
          esEdicion
            ? 'Actualiza los datos del movimiento financiero seleccionado.'
            : 'Captura los detalles de tu nuevo ingreso o gasto.'
        }
      />

      <FormularioMovimiento
        key={id || 'nuevo'}
        movimientoInicial={movimientoInicial}
        esEdicion={esEdicion}
        fechaHoy={fechaHoy}
      />
    </section>
  );
}
