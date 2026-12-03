import { useFinanzas } from '../context/FinanzasContext';
import EncabezadoPagina from '../components/EncabezadoPagina';

export default function Metas() {
  const { metas } = useFinanzas();

  return (
    <section>
      <EncabezadoPagina
        titulo="Metas de ahorro"
        descripcion="Organiza tus objetivos financieros y da seguimiento a tu progreso."
      />

      <div className="card">
        <p className="page-description">
          Tienes {metas.length} metas registradas. El seguimiento detallado se desarrollará en esta sección.
        </p>
      </div>
    </section>
  );
}
