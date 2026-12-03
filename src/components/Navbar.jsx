import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  History,
  Target,
  BarChart3,
  Settings,
  Wallet,
} from 'lucide-react';

const enlaces = [
  { to: '/', label: 'Inicio', icono: LayoutDashboard, end: true },
  { to: '/registrar', label: 'Registrar', icono: PlusCircle },
  { to: '/historial', label: 'Historial', icono: History },
  { to: '/metas', label: 'Metas', icono: Target },
  { to: '/reportes', label: 'Reportes', icono: BarChart3 },
  { to: '/ajustes', label: 'Ajustes', icono: Settings },
];

export default function Navbar() {
  return (
    <>
      {/* Menú lateral fijo en computadora */}
      <aside className="sidebar" aria-label="Menú principal">
        <div className="sidebar-brand">
          <div className="sidebar-logo-icon" aria-hidden="true">
            <Wallet size={22} />
          </div>
          <div className="sidebar-brand-text">
            <span className="sidebar-title">Amigo Financiero</span>
            <span className="sidebar-subtitle">Finanzas personales</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          {enlaces.map((enlace) => {
            const Icono = enlace.icono;
            return (
              <NavLink
                key={enlace.to}
                to={enlace.to}
                end={enlace.end}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' active' : ''}`
                }
              >
                <Icono size={20} />
                <span>{enlace.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Encabezado superior en celular */}
      <header className="mobile-header">
        <div className="sidebar-logo-icon" aria-hidden="true">
          <Wallet size={20} />
        </div>
        <span className="mobile-header-title">Amigo Financiero</span>
      </header>

      {/* Barra de navegación inferior en celular */}
      <nav className="bottom-nav" aria-label="Navegación móvil">
        {enlaces.map((enlace) => {
          const Icono = enlace.icono;
          return (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end={enlace.end}
              className={({ isActive }) =>
                `bottom-nav-link${isActive ? ' active' : ''}`
              }
            >
              <Icono size={20} />
              <span>{enlace.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
