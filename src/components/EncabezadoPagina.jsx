export default function EncabezadoPagina({
  titulo,
  subtitulo,
  descripcion,
  accion,
}) {
  const textoSecundario = subtitulo ?? descripcion;

  return (
    <header className="page-header">
      <div className="page-header-text">
        <h1 className="page-title">{titulo}</h1>
        {textoSecundario && (
          <p className="page-description">{textoSecundario}</p>
        )}
      </div>
      {accion && <div className="page-header-action">{accion}</div>}
    </header>
  );
}
