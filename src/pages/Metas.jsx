import { Plus, Target } from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TarjetaMeta from '../components/TarjetaMeta';
import EstadoVacio from '../components/EstadoVacio';

export default function Metas() {
  const { metas } = useFinanzas();

  return (
    <section className="goals-page">
      <EncabezadoPagina
        titulo="Metas de ahorro"
        subtitulo="Organiza tus objetivos financieros y da seguimiento a tu progreso."
        accion={
          <button type="button" className="btn-primary">
            <Plus size={18} />
            <span>+ Nueva meta</span>
          </button>
        }
      />

      {metas.length === 0 ? (
        <EstadoVacio
          icono={Target}
          mensaje="No tienes metas de ahorro"
          descripcion="Crea tu primera meta para empezar a ahorrar hacia lo que necesitas."
          textoBoton="+ Nueva meta"
        />
      ) : (
        <div className="goals-grid">
          {metas.map((meta) => (
            <TarjetaMeta key={meta.id} meta={meta} />
          ))}
        </div>
      )}
    </section>
  );
}
