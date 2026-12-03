import { Link } from 'react-router-dom';
import { obtenerCategoria } from '../data/categorias';
import { formatearFecha, formatearMoneda } from '../utils/formato';

export default function ItemMovimiento({ movimiento }) {
  const categoriaInfo = obtenerCategoria(
    movimiento.tipo,
    movimiento.categoria
  );
  const Icono = categoriaInfo.icono;
  const esIngreso = movimiento.tipo === 'ingreso';

  return (
    <Link to={`/movimiento/${movimiento.id}`} className="movement-item">
      <div className="movement-left">
        <div
          className="movement-icon-circle"
          style={{ backgroundColor: categoriaInfo.color }}
          aria-hidden="true"
        >
          <Icono size={20} />
        </div>
        <div className="movement-info">
          <span className="movement-description">{movimiento.descripcion}</span>
          <span className="movement-meta">
            {movimiento.categoria} · {formatearFecha(movimiento.fecha)}
          </span>
        </div>
      </div>

      <span className={`movement-amount ${esIngreso ? 'ingreso' : 'gasto'}`}>
        {esIngreso ? '+' : '−'}
        {formatearMoneda(movimiento.monto)}
      </span>
    </Link>
  );
}
