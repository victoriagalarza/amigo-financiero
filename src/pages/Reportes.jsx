import EncabezadoPagina from '../components/EncabezadoPagina';

export default function Reportes() {
  return (
    <section>
      <EncabezadoPagina
        titulo="Reportes"
        descripcion="Visualiza gráficas y estadísticas de tus ingresos y gastos por categoría y mes."
      />

      <div className="card">
        <p className="page-description">
          Las gráficas con Recharts y análisis comparativos se integrarán en esta pantalla.
        </p>
      </div>
    </section>
  );
}
