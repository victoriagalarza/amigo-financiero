import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  ArrowRight,
  PieChart as PieChartIcon,
  Receipt,
  Target,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useFinanzas } from '../context/FinanzasContext';
import { obtenerCategoria } from '../data/categorias';
import { formatearMoneda, obtenerNombreMes } from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TarjetaResumen from '../components/TarjetaResumen';
import ItemMovimiento from '../components/ItemMovimiento';
import TarjetaMeta from '../components/TarjetaMeta';
import EstadoVacio from '../components/EstadoVacio';

export default function Inicio() {
  const {
    movimientos,
    metas,
    balance,
    ingresosMesActual,
    gastosMesActual,
  } = useFinanzas();

  const [hoy] = useState(() => new Date());
  const nombreMes = obtenerNombreMes(hoy);
  const prefijoMesActual = `${hoy.getFullYear()}-${String(
    hoy.getMonth() + 1
  ).padStart(2, '0')}`;

  const gastosPorCategoriaMes = useMemo(() => {
    const mapa = new Map();
    for (const mov of movimientos) {
      if (
        mov.tipo === 'gasto' &&
        typeof mov.fecha === 'string' &&
        mov.fecha.startsWith(prefijoMesActual)
      ) {
        const acumulado = mapa.get(mov.categoria) || 0;
        mapa.set(mov.categoria, acumulado + (Number(mov.monto) || 0));
      }
    }

    return Array.from(mapa.entries())
      .map(([categoria, total]) => ({
        nombre: categoria,
        valor: total,
        color: obtenerCategoria('gasto', categoria).color,
      }))
      .sort((a, b) => b.valor - a.valor);
  }, [movimientos, prefijoMesActual]);

  const ultimosMovimientos = useMemo(
    () => movimientos.slice(0, 5),
    [movimientos]
  );

  return (
    <section className="dashboard-page">
      <EncabezadoPagina
        titulo={`¡Hola! Este es tu resumen de ${nombreMes}`}
        subtitulo="Revisa tu balance, tus gastos del mes y el avance hacia tus metas."
        accion={
          <Link to="/registrar" className="btn-primary btn-featured">
            <Plus size={18} />
            <span>+ Agregar movimiento</span>
          </Link>
        }
      />

      {/* 3 tarjetas resumen */}
      <div className="summary-grid">
        <TarjetaResumen
          titulo="Balance"
          monto={balance}
          textoSecundario="Saldo acumulado total"
          variante="balance"
          icono={Wallet}
        />
        <TarjetaResumen
          titulo="Ingresos del mes"
          monto={ingresosMesActual}
          textoSecundario={`Entradas en ${nombreMes}`}
          variante="ingreso"
          icono={TrendingUp}
        />
        <TarjetaResumen
          titulo="Gastos del mes"
          monto={gastosMesActual}
          textoSecundario={`Salidas en ${nombreMes}`}
          variante="gasto"
          icono={TrendingDown}
        />
      </div>

      {/* Gráfica de dona + Últimos movimientos */}
      <div className="dashboard-main-grid">
        <section className="card dashboard-panel">
          <div className="section-header">
            <h2 className="section-title">Gastos de {nombreMes} por categoría</h2>
          </div>

          {gastosPorCategoriaMes.length === 0 ? (
            <EstadoVacio
              icono={PieChartIcon}
              mensaje="Sin gastos este mes"
              descripcion="Cuando registres gastos en el mes actual verás su distribución aquí."
              textoBoton="Registrar gasto"
              rutaBoton="/registrar"
            />
          ) : (
            <div className="donut-layout">
              <div className="donut-chart-box">
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie
                      data={gastosPorCategoriaMes}
                      dataKey="valor"
                      nameKey="nombre"
                      cx="50%"
                      cy="50%"
                      innerRadius={64}
                      outerRadius={92}
                      paddingAngle={3}
                    >
                      {gastosPorCategoriaMes.map((entrada) => (
                        <Cell key={entrada.nombre} fill={entrada.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => formatearMoneda(value)}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="donut-center-label">
                  <span className="donut-center-caption">Total gastos</span>
                  <strong className="donut-center-value">
                    {formatearMoneda(gastosMesActual)}
                  </strong>
                </div>
              </div>

              <ul className="donut-legend">
                {gastosPorCategoriaMes.map((item) => (
                  <li key={item.nombre} className="donut-legend-item">
                    <span className="donut-legend-left">
                      <span
                        className="donut-legend-dot"
                        style={{ backgroundColor: item.color }}
                      />
                      <span>{item.nombre}</span>
                    </span>
                    <strong>{formatearMoneda(item.valor)}</strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="card dashboard-panel">
          <div className="section-header">
            <h2 className="section-title">Últimos movimientos</h2>
            <Link to="/historial" className="section-link">
              <span>Ver todos</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {ultimosMovimientos.length === 0 ? (
            <EstadoVacio
              icono={Receipt}
              mensaje="Aún no hay movimientos"
              descripcion="Empieza registrando tu primer ingreso o gasto."
              textoBoton="Agregar movimiento"
              rutaBoton="/registrar"
            />
          ) : (
            <div className="movements-stack">
              {ultimosMovimientos.map((mov) => (
                <ItemMovimiento key={mov.id} movimiento={mov} />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Mis metas (versión compacta) */}
      <section className="card dashboard-goals-section">
        <div className="section-header">
          <h2 className="section-title">Mis metas</h2>
          <Link to="/metas" className="section-link">
            <span>Ver metas</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        {metas.length === 0 ? (
          <EstadoVacio
            icono={Target}
            mensaje="Sin metas de ahorro"
            descripcion="Crea una meta para dar seguimiento a tus objetivos."
            textoBoton="Ir a metas"
            rutaBoton="/metas"
          />
        ) : (
          <div className="goals-compact-grid">
            {metas.map((meta) => (
              <TarjetaMeta key={meta.id} meta={meta} compacta />
            ))}
          </div>
        )}
      </section>
    </section>
  );
}
