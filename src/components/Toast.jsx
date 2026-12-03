import {
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Info,
  X,
} from 'lucide-react';

const ICONOS_TOAST = {
  exito: CheckCircle2,
  error: AlertCircle,
  advertencia: AlertTriangle,
  info: Info,
};

export default function Toast({ toast, onCerrar }) {
  if (!toast) return null;

  const tipo = ICONOS_TOAST[toast.tipo] ? toast.tipo : 'info';
  const Icono = ICONOS_TOAST[tipo];

  return (
    <div
      className={`toast toast-${tipo}`}
      role={tipo === 'error' || tipo === 'advertencia' ? 'alert' : 'status'}
      aria-live="polite"
    >
      <Icono size={20} className="toast-icon" aria-hidden="true" />
      <span className="toast-message">{toast.mensaje}</span>
      <button
        type="button"
        onClick={onCerrar}
        className="toast-close"
        aria-label="Cerrar notificación"
      >
        <X size={16} />
      </button>
    </div>
  );
}
