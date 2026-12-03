import { useParams } from 'react-router-dom';
import EncabezadoPagina from '../components/EncabezadoPagina';

export default function Registrar() {
  const { id } = useParams();
  const esEdicion = Boolean(id);

  return (
    <section>
      <EncabezadoPagina
        titulo={esEdicion ? 'Editar movimiento' : 'Registrar movimiento'}
        descripcion={
          esEdicion
            ? `Modifica la información del movimiento seleccionado (${id}).`
            : 'Agrega un nuevo ingreso o gasto a tu registro personal.'
        }
      />

      <div className="card">
        <p className="page-description">
          Formulario de {esEdicion ? 'edición' : 'registro'} de movimientos en desarrollo.
        </p>
      </div>
    </section>
  );
}
