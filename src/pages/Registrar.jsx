import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TrendingUp, TrendingDown, Save, X } from 'lucide-react';
import {
  CATEGORIAS_GASTO,
  CATEGORIAS_INGRESO,
  METODOS_PAGO,
} from '../data/categorias';
import EncabezadoPagina from '../components/EncabezadoPagina';

const MAX_DESCRIPCION = 100;

export default function Registrar() {
  const { id } = useParams();
  const esEdicion = Boolean(id);

  const [tipo, setTipo] = useState('gasto');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Comida');
  const [descripcion, setDescripcion] = useState('');
  const [fechaHoy] = useState(() => {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, '0');
    const dia = String(hoy.getDate()).padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
  });

  const categoriasDisponibles =
    tipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_GASTO;

  const handleCambiarTipo = (nuevoTipo) => {
    setTipo(nuevoTipo);
    const nuevaLista =
      nuevoTipo === 'ingreso' ? CATEGORIAS_INGRESO : CATEGORIAS_GASTO;
    setCategoriaSeleccionada(nuevaLista[0].nombre);
  };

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

      <form
        className="card form-card"
        onSubmit={(e) => e.preventDefault()}
        noValidate
      >
        {/* Selector tipo Ingreso / Gasto */}
        <div className="form-group">
          <span className="form-label">Tipo de movimiento</span>
          <div className="type-toggle-grid" role="group" aria-label="Tipo de movimiento">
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
          <div className="amount-input-wrapper">
            <span className="amount-currency-prefix">$</span>
            <input
              id="monto"
              type="number"
              min="0"
              step="0.01"
              placeholder="0.00"
              className="amount-input"
            />
          </div>
        </div>

        {/* Categorías como chips con ícono y color */}
        <div className="form-group">
          <span className="form-label">Categoría</span>
          <div className="category-chips-grid">
            {categoriasDisponibles.map((cat) => {
              const Icono = cat.icono;
              const activa = categoriaSeleccionada === cat.nombre;
              return (
                <button
                  key={cat.nombre}
                  type="button"
                  onClick={() => setCategoriaSeleccionada(cat.nombre)}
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
              defaultValue={fechaHoy}
              className="form-control"
            />
          </div>

          <div className="form-group">
            <label htmlFor="metodoPago" className="form-label">
              Método de pago
            </label>
            <select id="metodoPago" className="form-control" defaultValue="Efectivo">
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
            onChange={(e) => setDescripcion(e.target.value)}
            placeholder="Ej. Comida corrida cerca de CUCEI"
            className="form-control form-textarea"
          />
        </div>

        {/* Botones Guardar y Cancelar */}
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            <Save size={18} />
            <span>Guardar</span>
          </button>
          <Link to="/historial" className="btn-secondary">
            <X size={18} />
            <span>Cancelar</span>
          </Link>
        </div>
      </form>
    </section>
  );
}
