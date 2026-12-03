import { formatearMoneda } from '../utils/formato';

const MAPA_VARIANTES = {
  balance: 'balance',
  ingreso: 'ingreso',
  income: 'ingreso',
  gasto: 'gasto',
  expense: 'gasto',
};

export default function TarjetaResumen({
  titulo,
  monto,
  textoSecundario,
  variante = 'balance',
  icono: Icono,
}) {
  const claseVariante = MAPA_VARIANTES[variante] || 'balance';

  return (
    <article className={`card summary-card summary-card-${claseVariante}`}>
      <div className="summary-card-body">
        <p className="summary-card-label">{titulo}</p>
        <p className={`summary-card-value ${claseVariante}`}>
          {formatearMoneda(monto)}
        </p>
        {textoSecundario && (
          <p className="summary-card-subtext">{textoSecundario}</p>
        )}
      </div>
      {Icono && (
        <div
          className={`summary-icon-badge ${claseVariante}`}
          aria-hidden="true"
        >
          <Icono size={22} />
        </div>
      )}
    </article>
  );
}
