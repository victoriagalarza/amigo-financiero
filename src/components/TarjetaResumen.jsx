import { formatearMoneda } from '../utils/formato';

export default function TarjetaResumen({ titulo, monto, variante, icono: Icono }) {
  return (
    <article className="card summary-card">
      <div>
        <p className="summary-card-label">{titulo}</p>
        <p className={`summary-card-value ${variante}`}>
          {formatearMoneda(monto)}
        </p>
      </div>
      {Icono && (
        <div className={`summary-icon-badge ${variante}`} aria-hidden="true">
          <Icono size={22} />
        </div>
      )}
    </article>
  );
}
