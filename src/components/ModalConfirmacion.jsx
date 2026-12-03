import { useEffect } from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';

export default function ModalConfirmacion({
  abierto,
  titulo = 'Confirmar eliminación',
  mensaje,
  textoConfirmar = 'Eliminar',
  textoCancelar = 'Cancelar',
  onConfirmar,
  onCancelar,
}) {
  useEffect(() => {
    if (!abierto) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancelar();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [abierto, onCancelar]);

  if (!abierto) return null;

  return (
    <div className="modal-backdrop" onClick={onCancelar}>
      <div
        className="card modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-confirmacion-titulo"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-icon-danger" aria-hidden="true">
          <AlertTriangle size={26} />
        </div>
        <h2 id="modal-confirmacion-titulo" className="modal-title">
          {titulo}
        </h2>
        <p className="modal-message">{mensaje}</p>
        <div className="modal-actions">
          <button
            type="button"
            className="btn-secondary"
            onClick={onCancelar}
          >
            {textoCancelar}
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={onConfirmar}
          >
            <Trash2 size={16} />
            <span>{textoConfirmar}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
