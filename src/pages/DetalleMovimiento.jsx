import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Pencil,
  Trash2,
  Calendar,
  CreditCard,
  Tag,
  FileText,
  SearchX,
} from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import { obtenerCategoria } from '../data/categorias';
import { formatearFecha, formatearMoneda } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import EstadoVacio from '../components/EstadoVacio';

export default function DetalleMovimiento() {
  const { id } = useParams();
  const { movimientos } = useFinanzas();
  const movimiento = movimientos.find((mov) => mov.id === id);

  if (!movimiento) {
    return (
      <section>
        <EncabezadoPagina
          titulo="Detalle de movimiento"
          subtitulo="Información individual del movimiento seleccionado."
        />
        <EstadoVacio
          icono={SearchX}
          mensaje="Movimiento no encontrado"
          descripcion="Es posible que el movimiento haya sido eliminado o que el enlace sea incorrecto."
          textoBoton="Volver al historial"
          rutaBoton="/historial"
        />
      </section>
    );
  }

  const categoriaInfo = obtenerCategoria(
    movimiento.tipo,
    movimiento.categoria
  );
  const IconoCategoria = categoriaInfo.icono;
  const esIngreso = movimiento.tipo === 'ingreso';

  return (
    <section className="detail-page">
      <EncabezadoPagina
        titulo="Detalle de movimiento"
        subtitulo="Consulta la información completa de este registro."
      />

      <article className="card detail-card">
        <div className="detail-hero">
          <div
            className="detail-icon-circle"
            style={{ backgroundColor: categoriaInfo.color }}
            aria-hidden="true"
          >
            <IconoCategoria size={30} />
          </div>

          <div className="detail-hero-info">
            <span className={`detail-type-pill ${esIngreso ? 'ingreso' : 'gasto'}`}>
              {esIngreso ? 'Ingreso' : 'Gasto'}
            </span>
            <p className={`detail-amount ${esIngreso ? 'ingreso' : 'gasto'}`}>
              {esIngreso ? '+' : '−'}
              {formatearMoneda(movimiento.monto)}
            </p>
          </div>
        </div>

        <dl className="detail-meta-grid">
          <div className="detail-meta-item">
            <dt className="detail-meta-label">
              <Tag size={16} aria-hidden="true" />
              <span>Categoría</span>
            </dt>
            <dd className="detail-meta-value">{movimiento.categoria}</dd>
          </div>

          <div className="detail-meta-item">
            <dt className="detail-meta-label">
              <Calendar size={16} aria-hidden="true" />
              <span>Fecha</span>
            </dt>
            <dd className="detail-meta-value">
              {formatearFecha(movimiento.fecha)}
            </dd>
          </div>

          <div className="detail-meta-item">
            <dt className="detail-meta-label">
              <CreditCard size={16} aria-hidden="true" />
              <span>Método de pago</span>
            </dt>
            <dd className="detail-meta-value">{movimiento.metodoPago}</dd>
          </div>

          <div className="detail-meta-item detail-meta-full">
            <dt className="detail-meta-label">
              <FileText size={16} aria-hidden="true" />
              <span>Descripción</span>
            </dt>
            <dd className="detail-meta-value">{movimiento.descripcion}</dd>
          </div>
        </dl>

        <div className="detail-actions">
          <Link to={`/editar/${movimiento.id}`} className="btn-primary">
            <Pencil size={17} />
            <span>Editar</span>
          </Link>
          <button type="button" className="btn-danger-outline">
            <Trash2 size={17} />
            <span>Eliminar</span>
          </button>
          <Link to="/historial" className="btn-secondary">
            <ArrowLeft size={17} />
            <span>Volver al historial</span>
          </Link>
        </div>
      </article>
    </section>
  );
}
