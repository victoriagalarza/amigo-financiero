import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import EncabezadoPagina from '../components/EncabezadoPagina';

export default function NoEncontrado() {
  return (
    <section className="card not-found-card">
      <div className="not-found-code">404</div>
      <EncabezadoPagina
        titulo="Página no encontrada"
        descripcion="La ruta que buscas no existe o fue movida."
      />
      <Link to="/" className="btn-primary">
        <Home size={18} />
        <span>Volver al inicio</span>
      </Link>
    </section>
  );
}
