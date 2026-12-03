export default function EncabezadoPagina({ titulo, descripcion }) {
  return (
    <header className="page-header">
      <h1 className="page-title">{titulo}</h1>
      <p className="page-description">{descripcion}</p>
    </header>
  );
}
