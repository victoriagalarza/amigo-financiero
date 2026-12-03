import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  TrendingUp,
  TrendingDown,
  PiggyBank,
  CalendarRange,
  BarChart3,
  Lightbulb,
  ChevronRight,
  Wallet,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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

const PERIODOS = [
  { id: '3m', etiqueta: 'Últimos 3 meses' },
  { id: '6m', etiqueta: 'Últimos 6 meses' },
  { id: '12m', etiqueta: 'Últimos 12 meses' },
  { id: 'este-anio', etiqueta: 'Este año' },
];

function construirMesesPeriodo(periodoId, hoy) {
  const meses = [];

  if (periodoId === 'este-anio') {
    const anio = hoy.getFullYear();
    const mesActual = hoy.getMonth();
    for (let m = 0; m <= mesActual; m += 1) {
      const clave = `${anio}-${String(m + 1).padStart(2, '0')}`;
      meses.push({
        clave,
        mesCorto: formatearMesCorto(anio, m),
        mesLargo: formatearMesLargo(anio, m),
        ingresos: 0,
        gastos: 0,
        balanceAcumulado: 0,
      });
    }
    return meses;
  }

  const cantidadMeses =
    periodoId === '3m' ? 3 : periodoId === '12m' ? 12 : 6;

  for (let i = cantidadMeses - 1; i >= 0; i -= 1) {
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
      balanceAcumulado: 0,
    });
  }

  return meses;
}

export default function Reportes() {
  const { movimientos } = useFinanzas();
  const [hoy] = useState(() => new Date());
  const [periodo, setPeriodo] = useState('6m');

  const {
    datosMensuales,
    movimientosPeriodo,
    totalIngresosPeriodo,
    totalGastosPeriodo,
    promedioGastoMensual,
    porcentajeAhorro,
    mesMayorGasto,
    topCategoriasGasto,
    consejos,
  } = useMemo(() => {
    const meses = construirMesesPeriodo(periodo, hoy);
    const mapaMeses = new Map(meses.map((m) => [m.clave, m]));
    const movsEnPeriodo = [];

    let ingresosSum = 0;
    let gastosSum = 0;

    for (const mov of movimientos) {
      if (typeof mov.fecha !== 'string') continue;
      const clave = mov.fecha.slice(0, 7);
      const registro = mapaMeses.get(clave);
      if (!registro) continue;

      movsEnPeriodo.push(mov);
      const monto = Number(mov.monto) || 0;
      if (mov.tipo === 'ingreso') {
        registro.ingresos += monto;
        ingresosSum += monto;
      } else if (mov.tipo === 'gasto') {
        registro.gastos += monto;
        gastosSum += monto;
      }
    }

    let acumulado = 0;
    let mesPico = null;
    for (const mes of meses) {
      acumulado += mes.ingresos - mes.gastos;
      mes.balanceAcumulado = Number(acumulado.toFixed(2));
      if (!mesPico || mes.gastos > mesPico.gastos) {
        mesPico = mes;
      }
    }

    const promedioMensual = meses.length > 0 ? gastosSum / meses.length : 0;
    const ahorroPct =
      ingresosSum > 0 ? ((ingresosSum - gastosSum) / ingresosSum) * 100 : 0;

    const mapaCategorias = new Map();
    for (const mov of movsEnPeriodo) {
      if (mov.tipo !== 'gasto') continue;
      const monto = Number(mov.monto) || 0;
      mapaCategorias.set(
        mov.categoria,
        (mapaCategorias.get(mov.categoria) || 0) + monto
      );
    }

    const topCategorias = Array.from(mapaCategorias.entries())
      .map(([nombre, total]) => ({
        nombre,
        total,
        porcentajeTotal: gastosSum > 0 ? (total / gastosSum) * 100 : 0,
        info: obtenerCategoria('gasto', nombre),
      }))
      .sort((a, b) => b.total - a.total)
      .slice(0, 5);

    const listaConsejos = [];
    if (movsEnPeriodo.length > 0) {
      if (ahorroPct < 10) {
        listaConsejos.push({
          tipo: 'alerta',
          texto: 'Intenta ahorrar al menos el 10% de tus ingresos.',
        });
      } else if (ahorroPct >= 20) {
        listaConsejos.push({
          tipo: 'exito',
          texto: '¡Excelente! Estás ahorrando más del 20% de tus ingresos.',
        });
      } else {
        listaConsejos.push({
          tipo: 'info',
          texto: `Vas por buen camino: tu ahorro del ${ahorroPct.toFixed(
            1
          )}% te acerca a la meta recomendada del 20%.`,
        });
      }

      const categoriaPrincipal = topCategorias[0];
      if (categoriaPrincipal && categoriaPrincipal.porcentajeTotal > 30) {
        listaConsejos.push({
          tipo: 'alerta',
          texto: `Tu mayor gasto es ${categoriaPrincipal.nombre} (${categoriaPrincipal.porcentajeTotal.toFixed(
            1
          )}%), revisa si puedes reducirlo.`,
        });
      } else if (categoriaPrincipal) {
        listaConsejos.push({
          tipo: 'exito',
          texto:
            'Tus gastos están bien distribuidos; ninguna categoría supera el 30% del total.',
        });
      }

      if (mesPico && mesPico.gastos > promedioMensual * 1.15) {
        listaConsejos.push({
          tipo: 'info',
          texto: `En ${mesPico.mesLargo} gastaste ${formatearMoneda(
            mesPico.gastos
          )}, por encima de tu promedio mensual. Anticipa esos picos en tu presupuesto.`,
        });
      }
    }

    return {
      datosMensuales: meses,
      movimientosPeriodo: movsEnPeriodo,
      totalIngresosPeriodo: ingresosSum,
      totalGastosPeriodo: gastosSum,
      promedioGastoMensual: promedioMensual,
      porcentajeAhorro: ahorroPct,
      mesMayorGasto: mesPico,
      topCategoriasGasto: topCategorias,
      consejos: listaConsejos.slice(0, 3),
    };
  }, [movimientos, periodo, hoy]);

  const etiquetaPeriodo =
    PERIODOS.find((p) => p.id === periodo)?.etiqueta || 'Últimos 6 meses';

  return (
    <section className="reports-page">
      <EncabezadoPagina
        titulo="Reportes"
        subtitulo="Analiza tus ingresos, gastos y balance acumulado según el periodo elegido."
        accion={
          <div
            className="period-selector"
            role="group"
            aria-label="Seleccionar periodo del reporte"
          >
            {PERIODOS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`period-btn${
                  periodo === item.id ? ' active' : ''
                }`}
                onClick={() => setPeriodo(item.id)}
              >
                {item.etiqueta}
              </button>
            ))}
          </div>
        }
      />

      {movimientosPeriodo.length === 0 ? (
        <EstadoVacio
          icono={BarChart3}
          mensaje="No hay datos en este periodo"
          descripcion={`No se encontraron ingresos ni gastos registrados para "${etiquetaPeriodo}".`}
          textoBoton="Registrar movimiento"
          rutaBoton="/registrar"
        />
      ) : (
        <>
          {/* 5 tarjetas de indicadores */}
          <div className="reports-kpi-grid">
            <article className="card summary-card">
              <div className="summary-card-body">
                <p className="summary-card-label">Total de ingresos</p>
                <p className="summary-card-value ingreso">
                  {formatearMoneda(totalIngresosPeriodo)}
                </p>
                <p className="summary-card-subtext">{etiquetaPeriodo}</p>
              </div>
              <div className="summary-icon-badge ingreso" aria-hidden="true">
                <TrendingUp size={22} />
              </div>
            </article>

            <article className="card summary-card">
              <div className="summary-card-body">
                <p className="summary-card-label">Total de gastos</p>
                <p className="summary-card-value gasto">
                  {formatearMoneda(totalGastosPeriodo)}
                </p>
                <p className="summary-card-subtext">{etiquetaPeriodo}</p>
              </div>
              <div className="summary-icon-badge gasto" aria-hidden="true">
                <TrendingDown size={22} />
              </div>
            </article>

            <article className="card summary-card">
              <div className="summary-card-body">
                <p className="summary-card-label">Porcentaje de ahorro</p>
                <p className="summary-card-value balance">
                  {porcentajeAhorro.toFixed(1)}%
                </p>
                <p className="summary-card-subtext">
                  Sobre ingresos del periodo
                </p>
              </div>
              <div className="summary-icon-badge balance" aria-hidden="true">
                <PiggyBank size={22} />
              </div>
            </article>

            <article className="card summary-card">
              <div className="summary-card-body">
                <p className="summary-card-label">Promedio gasto mensual</p>
                <p className="summary-card-value gasto">
                  {formatearMoneda(promedioGastoMensual)}
                </p>
                <p className="summary-card-subtext">
                  {datosMensuales.length}{' '}
                  {datosMensuales.length === 1 ? 'mes' : 'meses'}
                </p>
              </div>
              <div className="summary-icon-badge gasto" aria-hidden="true">
                <Wallet size={22} />
              </div>
            </article>

            <article className="card summary-card">
              <div className="summary-card-body">
                <p className="summary-card-label">Mes con más gasto</p>
                <p className="summary-card-value report-month-value">
                  {mesMayorGasto && mesMayorGasto.gastos > 0
                    ? mesMayorGasto.mesLargo
                    : 'Sin gastos'}
                </p>
                <p className="summary-card-subtext">
                  {mesMayorGasto && mesMayorGasto.gastos > 0
                    ? formatearMoneda(mesMayorGasto.gastos)
                    : 'Sin salidas en el periodo'}
                </p>
              </div>
              <div className="summary-icon-badge balance" aria-hidden="true">
                <CalendarRange size={22} />
              </div>
            </article>
          </div>

          {/* Gráfica de barras + Gráfica de línea de balance acumulado */}
          <div className="reports-charts-grid">
            <section className="card dashboard-panel">
              <div className="section-header">
                <h2 className="section-title">
                  Ingresos vs. gastos ({etiquetaPeriodo.toLowerCase()})
                </h2>
              </div>

              <div className="bar-chart-box">
                <ResponsiveContainer width="100%" height={290}>
                  <BarChart
                    data={datosMensuales}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="mesCorto"
                      tick={{ fill: '#64748B', fontSize: 12 }}
                    />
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

            <section className="card dashboard-panel">
              <div className="section-header">
                <h2 className="section-title">Balance acumulado mes a mes</h2>
              </div>

              <div className="bar-chart-box">
                <ResponsiveContainer width="100%" height={290}>
                  <LineChart
                    data={datosMensuales}
                    margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                    <XAxis
                      dataKey="mesCorto"
                      tick={{ fill: '#64748B', fontSize: 12 }}
                    />
                    <YAxis
                      tick={{ fill: '#64748B', fontSize: 12 }}
                      tickFormatter={(v) => `$${v}`}
                    />
                    <Tooltip formatter={(value) => formatearMoneda(value)} />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="balanceAcumulado"
                      name="Balance acumulado"
                      stroke="#10B981"
                      strokeWidth={3}
                      dot={{ r: 4, fill: '#10B981' }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Top 5 categorías + Consejos */}
          <div className="reports-main-grid">
            <section className="card dashboard-panel">
              <div className="section-header">
                <h2 className="section-title">¿En qué gasto más?</h2>
                <span className="section-subtitle-hint">
                  Haz clic en una categoría para ver su historial
                </span>
              </div>

              {topCategoriasGasto.length === 0 ? (
                <EstadoVacio
                  icono={BarChart3}
                  mensaje="Sin gastos en este periodo"
                  descripcion="Registra gastos para ver las categorías principales."
                  textoBoton="Registrar gasto"
                  rutaBoton="/registrar"
                />
              ) : (
                <ul className="top-categories-list">
                  {topCategoriasGasto.map((cat) => {
                    const Icono = cat.info.icono;
                    return (
                      <li key={cat.nombre}>
                        <Link
                          to={`/historial?categoria=${encodeURIComponent(
                            cat.nombre
                          )}`}
                          className="top-category-item top-category-link"
                        >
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
                            <div className="top-category-values">
                              <span className="top-category-pct">
                                {cat.porcentajeTotal.toFixed(1)}%
                              </span>
                              <strong className="top-category-amount">
                                {formatearMoneda(cat.total)}
                              </strong>
                              <ChevronRight
                                size={16}
                                className="top-category-chevron"
                                aria-hidden="true"
                              />
                            </div>
                          </div>
                          <div className="top-category-track">
                            <div
                              className="top-category-fill"
                              style={{
                                width: `${Math.min(100, cat.porcentajeTotal)}%`,
                                backgroundColor: cat.info.color,
                              }}
                            />
                          </div>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            <section className="card dashboard-panel">
              <div className="section-header">
                <h2 className="section-title">
                  Consejos de tu Amigo Financiero
                </h2>
              </div>

              <ul className="advice-list">
                {consejos.map((consejo, idx) => (
                  <li
                    key={idx}
                    className={`advice-item advice-${consejo.tipo}`}
                  >
                    <Lightbulb
                      size={19}
                      className="advice-icon"
                      aria-hidden="true"
                    />
                    <span>{consejo.texto}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </>
      )}
    </section>
  );
}
