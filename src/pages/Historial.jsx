import { Link } from 'react-router-dom';
import { useFinanzas } from '../context/FinanzasContext';
import { formatearFechaCorta, formatearMoneda } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';

export default function Historial() {
  const { movimientos } = useFinanzas();

  return (
    <section>
      <EncabezadoPagina
        titulo="Historial de movimientos"
        descripcion="Consulta todos tus ingresos y gastos registrados hasta la fecha."
      />

      {movimientos.length === 0 ? (
        <div className="card">
          <p className="page-description">No hay movimientos registrados.</p>
        </div>
      ) : (
        <ul className="movements-list">
          {movimientos.map((mov) => (
            <li key={mov.id}>
              <Link to={`/movimiento/${mov.id}`} className="movement-item">
                <div className="movement-info">
                  <span className="movement-description">
                    {mov.descripcion}
                  </span>
                  <span className="movement-meta">
                    {mov.categoria} · {formatearFechaCorta(mov.fecha)} ·{' '}
                    {mov.metodoPago}
                  </span>
                </div>
                <span className={`movement-amount ${mov.tipo}`}>
                  {mov.tipo === 'gasto' ? '-' : '+'}
                  {formatearMoneda(mov.monto)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
