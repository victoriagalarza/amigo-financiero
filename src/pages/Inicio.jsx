import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import EncabezadoPagina from '../components/EncabezadoPagina';
import TarjetaResumen from '../components/TarjetaResumen';

export default function Inicio() {
  const { balance, ingresosMesActual, gastosMesActual } = useFinanzas();

  return (
    <section>
      <EncabezadoPagina
        titulo="Inicio"
        descripcion="Resumen general de tus finanzas personales y actividad del mes actual."
      />

      <div className="summary-grid">
        <TarjetaResumen
          titulo="Balance"
          monto={balance}
          variante="balance"
          icono={Wallet}
        />
        <TarjetaResumen
          titulo="Ingresos del mes"
          monto={ingresosMesActual}
          variante="income"
          icono={TrendingUp}
        />
        <TarjetaResumen
          titulo="Gastos del mes"
          monto={gastosMesActual}
          variante="expense"
          icono={TrendingDown}
        />
      </div>
    </section>
  );
}
