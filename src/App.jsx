import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { FinanzasProvider } from './context/FinanzasContext';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Registrar from './pages/Registrar';
import Historial from './pages/Historial';
import DetalleMovimiento from './pages/DetalleMovimiento';
import Metas from './pages/Metas';
import Reportes from './pages/Reportes';
import Ajustes from './pages/Ajustes';
import NoEncontrado from './pages/NoEncontrado';

export default function App() {
  return (
    <FinanzasProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Inicio />} />
            <Route path="/registrar" element={<Registrar />} />
            <Route path="/editar/:id" element={<Registrar />} />
            <Route path="/historial" element={<Historial />} />
            <Route path="/movimiento/:id" element={<DetalleMovimiento />} />
            <Route path="/metas" element={<Metas />} />
            <Route path="/reportes" element={<Reportes />} />
            <Route path="/ajustes" element={<Ajustes />} />
            <Route path="*" element={<NoEncontrado />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </FinanzasProvider>
  );
}
