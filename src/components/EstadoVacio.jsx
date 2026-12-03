import { Link } from 'react-router-dom';

export default function EstadoVacio({
  icono: Icono,
  mensaje,
  descripcion,
  textoBoton,
  rutaBoton,
  onAccion,
}) {
  return (
    <div className="card empty-state">
      {Icono && (
        <div className="empty-state-icon" aria-hidden="true">
          <Icono size={32} />
        </div>
      )}
      <h2 className="empty-state-message">{mensaje}</h2>
      {descripcion && <p className="empty-state-description">{descripcion}</p>}

      {textoBoton && rutaBoton && (
        <Link to={rutaBoton} className="btn-primary">
          {textoBoton}
        </Link>
      )}

      {textoBoton && !rutaBoton && (
        <button type="button" className="btn-primary" onClick={onAccion}>
          {textoBoton}
        </button>
      )}
    </div>
  );
}
