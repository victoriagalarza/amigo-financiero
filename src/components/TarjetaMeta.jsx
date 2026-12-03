import { useState } from 'react';
import { Calendar, Coins, Trash2, PiggyBank } from 'lucide-react';
import BarraProgreso from './BarraProgreso';
import {
  calcularDiasRestantes,
  formatearFecha,
  formatearMoneda,
} from '../utils/formato';

export default function TarjetaMeta({
  meta,
  compacta = false,
  onAbonar,
  onEliminar,
}) {
  const [fechaReferencia] = useState(() => new Date());

  const objetivo = Number(meta.montoObjetivo) || 0;
  const ahorrado = Number(meta.montoAhorrado) || 0;
  const faltante = Math.max(0, objetivo - ahorrado);
  const porcentaje = objetivo > 0 ? (ahorrado / objetivo) * 100 : 0;
  const cumplida = ahorrado >= objetivo && objetivo > 0;
  const diasRestantes = calcularDiasRestantes(meta.fechaLimite, fechaReferencia);
  const vencida = !cumplida && diasRestantes < 0;

  let textoDias = `Faltan ${diasRestantes} días`;
  if (cumplida) {
    textoDias = 'Meta alcanzada';
  } else if (vencida) {
    textoDias = 'Vencida';
  } else if (diasRestantes === 1) {
    textoDias = 'Falta 1 día';
  } else if (diasRestantes === 0) {
    textoDias = 'Vence hoy';
  }

  const mesesRestantes = Math.max(1, Math.ceil(Math.max(1, diasRestantes) / 30));
  const ahorroMensualNecesario = faltante / mesesRestantes;

  return (
    <article className={`card goal-card${compacta ? ' compact' : ''}`}>
      <div className="goal-card-header">
        <h3 className="goal-card-title">{meta.nombre}</h3>
        {cumplida && (
          <span className="goal-badge-complete">¡Meta cumplida! 🎉</span>
        )}
      </div>

      <div className="goal-amounts">
        <span className="goal-saved">{formatearMoneda(ahorrado)}</span>
        <span className="goal-target"> / {formatearMoneda(objetivo)}</span>
      </div>

      <BarraProgreso porcentaje={porcentaje} />

      <div className="goal-meta-footer">
        <span className="goal-date">
          <Calendar size={15} aria-hidden="true" />
          <span>Límite: {formatearFecha(meta.fechaLimite)}</span>
        </span>
        <span className={`goal-days${vencida ? ' expired' : ''}`}>
          {textoDias}
        </span>
      </div>

      {!compacta && !cumplida && !vencida && faltante > 0 && (
        <div className="goal-monthly-hint">
          <PiggyBank size={15} aria-hidden="true" />
          <span>
            Necesitas ahorrar{' '}
            <strong>{formatearMoneda(ahorroMensualNecesario)}</strong> / mes (
            {mesesRestantes} {mesesRestantes === 1 ? 'mes' : 'meses'})
          </span>
        </div>
      )}

      {!compacta && (
        <div className="goal-actions">
          {!cumplida && (
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => onAbonar?.(meta)}
            >
              <Coins size={16} />
              <span>Abonar</span>
            </button>
          )}
          <button
            type="button"
            className="btn-danger-outline btn-sm"
            onClick={() => onEliminar?.(meta)}
          >
            <Trash2 size={16} />
            <span>Eliminar</span>
          </button>
        </div>
      )}
    </article>
  );
}
