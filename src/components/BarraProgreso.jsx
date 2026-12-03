export default function BarraProgreso({ porcentaje = 0, mostrarEtiqueta = true }) {
  const porcentajeSeguro = Math.max(0, Math.min(100, Math.round(porcentaje)));

  let claseColor = 'naranja';
  if (porcentajeSeguro >= 100) {
    claseColor = 'verde';
  } else if (porcentajeSeguro >= 50) {
    claseColor = 'azul';
  }

  return (
    <div className="progress-wrapper">
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={porcentajeSeguro}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`progress-fill ${claseColor}`}
          style={{ width: `${porcentajeSeguro}%` }}
        />
      </div>
      {mostrarEtiqueta && (
        <span className={`progress-label ${claseColor}`}>
          {porcentajeSeguro}%
        </span>
      )}
    </div>
  );
}
