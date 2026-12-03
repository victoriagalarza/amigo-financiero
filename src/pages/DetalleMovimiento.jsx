import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import { formatearFecha, formatearMoneda } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';

export default function DetalleMovimiento() {
  const { id } = useParams();
  const { movimientos } = useFinanzas();
  const movimiento = movimientos.find((mov) => mov.id === id);

  return (
    <section>
      <EncabezadoPagina
        titulo="Detalle de movimiento"
        descripcion="Información individual del ingreso o gasto seleccionado."
      />

      <div className="card">
        {movimiento ? (
          <div>
            <p className="summary-card-label">{movimiento.categoria}</p>
            <h2 style={{ margin: '0 0 8px' }}>{movimiento.descripcion}</h2>
            <p className={`summary-card-value ${movimiento.tipo === 'ingreso' ? 'income' : 'expense'}`}>
              {movimiento.tipo === 'gasto' ? '-' : '+'}
              {formatearMoneda(movimiento.monto)}
            </p>
            <p className="page-description" style={{ marginTop: '12px' }}>
              Fecha: {formatearFecha(movimiento.fecha)} · Método de pago:{' '}
              {movimiento.metodoPago}
            </p>
          </div>
        ) : (
          <p className="page-description">
            No se encontró el movimiento con identificador {id}.
          </p>
        )}

        <div style={{ marginTop: '20px' }}>
          <Link to="/historial" className="btn-primary">
            <ArrowLeft size={18} />
            <span>Volver al historial</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
