import { useMemo, useState } from 'react';
import { TrendingDown, PiggyBank, CalendarRange, BarChart3 } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useFinanzas } from '../context/FinanzasContext';
import { obtenerCategoria } from '../data/categorias';
import {
  formatearMesCorto,
  formatearMesLargo,
  formatearMoneda,
} from '../utils/formato';
import EncabezadoPagina from '../components/EncabezadoPagina';
import EstadoVacio from '../components/EstadoVacio';

export default function Reportes() {
  const { movimientos, totalIngresos, totalGastos } = useFinanzas();
  const [hoy] = useState(() => new Date());

  const datosUltimos6Meses = useMemo(() => {
    const meses = [];
    for (let i = 5; i >= 0; i -= 1) {
      const fecha = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1);
      const anio = fecha.getFullYear();
      const mesIndex = fecha.getMonth();
      const clave = `${anio}-${String(mesIndex + 1).padStart(2, '0')}`;
      meses.push({
        clave,
        mesCorto: formatearMesCorto(anio, mesIndex),
        mesLargo: formatearMesLargo(anio, mesIndex),
        ingresos: 0,
        gastos: 0,
      });
    }

    const mapaMeses = new Map(meses.map((m) => [m.clave, m]));
    for (const mov of movimientos) {
      if (typeof mov.fecha !== 'string') continue;
      const clave = mov.fecha.slice(0, 7);
      const registro = mapaMeses.get(clave);
      if (!registro) continue;
      const monto = Number(mov.monto) || 0;
      if (mov.tipo === 'ingreso') {
        registro.ingresos += monto;
      } else if (mov.tipo === 'gasto') {
        registro.gastos += monto;
      }
    }

    return meses;
  }, [movimientos, hoy]);

  const topCategoriasGasto = useMemo(() => {
    const mapa = new Map();
    for (const mov of movimientos) {
      if (mov.tipo !== 'gasto') continue;
      const monto = Number(mov.monto) || 0;
      mapa.set(mov.categoria, (mapa.get(mov.categoria) || 0) + monto);
    }

    const ordenadas = Array.from(mapa.entries())
      .map(([nombre, total]) => ({
        nombre,
        total,
        info: obtenerCategoria('gasto', nombre),
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    const maximo = ordenadas[0]?.total || 1;
    return ordenadas.map((item) => ({
      ...item,
      porcentaje: Math.round((item.total / maximo) * 100),
    }));
  }, [movimientos]);

  const indicadores = useMemo(() => {
    const gasto6Meses = datosUltimos6Meses.reduce(
      (acc, mes) => acc + mes.gastos,
      0
    );
    const promedioGastoMensual = gasto6Meses / 6;

    const porcentajeAhorro =
      totalIngresos > 0
        ? ((totalIngresos - totalGastos) / totalIngresos) * 100
        : 0;

    let mesMayorGasto = null;
    for (const mes of datosUltimos6Meses) {
      if (!mesMayorGasto || mes.gastos > mesMayorGasto.gastos) {
        mesMayorGasto = mes;
      }
    }

    return {
      promedioGastoMensual,
      porcentajeAhorro,
      mesMayorGasto,
    };
  }, [datosUltimos6Meses, totalIngresos, totalGastos]);

  return (
    <section className="reports-page">
      <EncabezadoPagina
        titulo="Reportes"
        subtitulo="Analiza tus ingresos, gastos y hábitos financieros de los últimos 6 meses."
      />

      {/* Tarjetas de indicadores */}
      <div className="summary-grid">
        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Promedio de gasto mensual</p>
            <p className="summary-card-value gasto">
              {formatearMoneda(indicadores.promedioGastoMensual)}
            </p>
            <p className="summary-card-subtext">Basado en los últimos 6 meses</p>
          </div>
          <div className="summary-icon-badge gasto" aria-hidden="true">
            <TrendingDown size={22} />
          </div>
        </article>

        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Porcentaje de ahorro</p>
            <p className="summary-card-value balance">
              {indicadores.porcentajeAhorro.toFixed(1)}%
            </p>
            <p className="summary-card-subtext">
              Sobre el total de ingresos registrados
            </p>
          </div>
          <div className="summary-icon-badge balance" aria-hidden="true">
            <PiggyBank size={22} />
          </div>
        </article>

        <article className="card summary-card">
          <div className="summary-card-body">
            <p className="summary-card-label">Mes con más gasto</p>
            <p className="summary-card-value report-month-value">
              {indicadores.mesMayorGasto && indicadores.mesMayorGasto.gastos > 0
                ? indicadores.mesMayorGasto.mesLargo
                : 'Sin datos'}
            </p>
            <p className="summary-card-subtext">
              {indicadores.mesMayorGasto && indicadores.mesMayorGasto.gastos > 0
                ? formatearMoneda(indicadores.mesMayorGasto.gastos)
                : 'Registra gastos para ver este dato'}
            </p>
          </div>
          <div className="summary-icon-badge ingreso" aria-hidden="true">
            <CalendarRange size={22} />
          </div>
        </article>
      </div>

      <div className="reports-main-grid">
        {/* Gráfica de barras últimos 6 meses */}
        <section className="card dashboard-panel">
          <div className="section-header">
            <h2 className="section-title">
              Ingresos vs. gastos (últimos 6 meses)
            </h2>
          </div>

          <div className="bar-chart-box">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={datosUltimos6Meses}
                margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="mesCorto" tick={{ fill: '#64748B', fontSize: 12 }} />
                <YAxis
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip formatter={(value) => formatearMoneda(value)} />
                <Legend />
                <Bar
                  dataKey="ingresos"
                  name="Ingresos"
                  fill="#22C55E"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="gastos"
                  name="Gastos"
                  fill="#EF4444"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Lista ¿En qué gasto más? */}
        <section className="card dashboard-panel">
          <div className="section-header">
            <h2 className="section-title">¿En qué gasto más?</h2>
          </div>

          {topCategoriasGasto.length === 0 ? (
            <EstadoVacio
              icono={BarChart3}
              mensaje="Sin gastos registrados"
              descripcion="Aquí verás las 5 categorías con mayor gasto."
              textoBoton="Registrar gasto"
              rutaBoton="/registrar"
            />
          ) : (
            <ul className="top-categories-list">
              {topCategoriasGasto.map((cat) => {
                const Icono = cat.info.icono;
                return (
                  <li key={cat.nombre} className="top-category-item">
                    <div className="top-category-row">
                      <div className="top-category-name">
                        <span
                          className="top-category-icon"
                          style={{ backgroundColor: cat.info.color }}
                          aria-hidden="true"
                        >
                          <Icono size={16} />
                        </span>
                        <span>{cat.nombre}</span>
                      </div>
                      <strong className="top-category-amount">
                        {formatearMoneda(cat.total)}
                      </strong>
                    </div>
                    <div className="top-category-track">
                      <div
                        className="top-category-fill"
                        style={{
                          width: `${cat.porcentaje}%`,
                          backgroundColor: cat.info.color,
                        }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </section>
  );
}
