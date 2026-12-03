import { useState } from 'react';

export default function Footer() {
  const [anioActual] = useState(() => new Date().getFullYear());

  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="footer-brand">Amigo Financiero © {anioActual}</p>
        <p>Desarrollado por Victoria Angélica Galarza Pérez</p>
        <p>Desarrollo de Aplicaciones Web en la Nube y Móviles</p>
        <p>Prof. Zeus Emanuel Gutiérrez Cobian</p>
        <p>CUCEI – Universidad de Guadalajara · Calendario 2026B</p>
      </div>
    </footer>
  );
}
