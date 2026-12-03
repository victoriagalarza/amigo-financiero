import { useState } from 'react';
import {
  User,
  Wallet,
  Database,
  Download,
  RotateCcw,
  Trash2,
  Info,
  Save,
} from 'lucide-react';
import { useFinanzas } from '../context/FinanzasContext';
import EncabezadoPagina from '../components/EncabezadoPagina';
import ModalConfirmacion from '../components/ModalConfirmacion';

function escaparCeldaCSV(valor) {
  const texto = String(valor ?? '');
  if (/[",\n\r]/.test(texto)) {
    return `"${texto.replace(/"/g, '""')}"`;
  }
  return texto;
}

export default function Ajustes() {
  const {
    movimientos,
    nombreUsuario,
    presupuestoMensual,
    actualizarNombreUsuario,
    actualizarPresupuestoMensual,
    restablecerDatos,
    borrarTodosLosDatos,
    mostrarToast,
  } = useFinanzas();

  const [nombreInput, setNombreInput] = useState(nombreUsuario);
  const [presupuestoInput, setPresupuestoInput] = useState(
    presupuestoMensual ? String(presupuestoMensual) : ''
  );
  const [errorPresupuesto, setErrorPresupuesto] = useState('');
  const [modalAccion, setModalAccion] = useState(null); // 'restablecer' | 'borrar' | null

  const handleGuardarPerfil = (e) => {
    e.preventDefault();
    actualizarNombreUsuario(nombreInput);
    mostrarToast('Nombre guardado correctamente', 'exito');
  };

  const handleGuardarPresupuesto = (e) => {
    e.preventDefault();
    const texto = String(presupuestoInput).trim();

    if (texto === '') {
      actualizarPresupuestoMensual(null);
      setErrorPresupuesto('');
      mostrarToast('Presupuesto mensual desactivado', 'info');
      return;
    }

    const numero = Number(texto);
    if (Number.isNaN(numero) || numero <= 0) {
      setErrorPresupuesto('El presupuesto debe ser un número mayor a 0.');
      return;
    }
    if (!/^\d+(\.\d{1,2})?$/.test(texto)) {
      setErrorPresupuesto('El presupuesto puede tener máximo 2 decimales.');
      return;
    }

    actualizarPresupuestoMensual(numero);
    setErrorPresupuesto('');
    mostrarToast('Presupuesto mensual guardado', 'exito');
  };

  const handleExportarCSV = () => {
    if (movimientos.length === 0) {
      mostrarToast('No hay movimientos para exportar', 'info');
      return;
    }

    const encabezados = [
      'ID',
      'Tipo',
      'Monto',
      'Categoría',
      'Fecha',
      'Descripción',
      'Método de pago',
    ];

    const filas = movimientos.map((mov) =>
      [
        escaparCeldaCSV(mov.id),
        escaparCeldaCSV(mov.tipo),
        escaparCeldaCSV(mov.monto),
        escaparCeldaCSV(mov.categoria),
        escaparCeldaCSV(mov.fecha),
        escaparCeldaCSV(mov.descripcion),
        escaparCeldaCSV(mov.metodoPago),
      ].join(',')
    );

    const contenidoCSV = `\uFEFF${encabezados.join(',')}\r\n${filas.join('\r\n')}`;
    const blob = new Blob([contenidoCSV], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement('a');
    enlace.href = url;
    enlace.setAttribute('download', 'movimientos-amigo-financiero.csv');
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);

    mostrarToast('Archivo CSV descargado correctamente', 'exito');
  };

  const handleConfirmarModal = () => {
    if (modalAccion === 'restablecer') {
      restablecerDatos();
      setModalAccion(null);
      mostrarToast('Datos de ejemplo restablecidos', 'exito');
    } else if (modalAccion === 'borrar') {
      borrarTodosLosDatos();
      setNombreInput('');
      setPresupuestoInput('');
      setErrorPresupuesto('');
      setModalAccion(null);
      mostrarToast('Todos los datos han sido borrados', 'info');
    }
  };

  return (
    <section className="settings-page">
      <EncabezadoPagina
        titulo="Ajustes"
        subtitulo="Personaliza tu perfil, define tu presupuesto mensual y administra tus datos."
      />

      <div className="settings-grid">
        {/* 1. Perfil */}
        <article className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-badge" aria-hidden="true">
              <User size={20} />
            </div>
            <div>
              <h2 className="section-title">Perfil</h2>
              <p className="summary-card-subtext">
                Personaliza el saludo en la pantalla de Inicio.
              </p>
            </div>
          </div>

          <form className="settings-form" onSubmit={handleGuardarPerfil}>
            <div className="form-group">
              <label htmlFor="ajuste-nombre" className="form-label">
                Tu nombre
              </label>
              <input
                id="ajuste-nombre"
                type="text"
                maxLength={40}
                value={nombreInput}
                onChange={(e) => setNombreInput(e.target.value)}
                placeholder="Ej. Victoria"
                className="form-control"
              />
            </div>

            <div className="settings-form-actions">
              <button type="submit" className="btn-primary btn-sm">
                <Save size={16} />
                <span>Guardar perfil</span>
              </button>
            </div>
          </form>
        </article>

        {/* 2. Presupuesto mensual */}
        <article className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-badge" aria-hidden="true">
              <Wallet size={20} />
            </div>
            <div>
              <h2 className="section-title">Presupuesto mensual</h2>
              <p className="summary-card-subtext">
                Límite mensual opcional para controlar tus gastos.
              </p>
            </div>
          </div>

          <form
            className="settings-form"
            onSubmit={handleGuardarPresupuesto}
            noValidate
          >
            <div className="form-group">
              <label htmlFor="ajuste-presupuesto" className="form-label">
                Monto mensual (MXN, opcional)
              </label>
              <input
                id="ajuste-presupuesto"
                type="number"
                step="any"
                value={presupuestoInput}
                onChange={(e) => {
                  setPresupuestoInput(e.target.value);
                  if (errorPresupuesto) setErrorPresupuesto('');
                }}
                placeholder="Ej. 3500.00 (deja vacío para quitar)"
                className={`form-control${
                  errorPresupuesto ? ' input-error' : ''
                }`}
              />
              {errorPresupuesto && (
                <p className="field-error">{errorPresupuesto}</p>
              )}
            </div>

            <div className="settings-form-actions">
              <button type="submit" className="btn-primary btn-sm">
                <Save size={16} />
                <span>Guardar presupuesto</span>
              </button>
            </div>
          </form>
        </article>

        {/* 3. Datos */}
        <article className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-badge" aria-hidden="true">
              <Database size={20} />
            </div>
            <div>
              <h2 className="section-title">Datos</h2>
              <p className="summary-card-subtext">
                Exporta tu historial o administra los datos guardados en este dispositivo.
              </p>
            </div>
          </div>

          <div className="settings-data-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleExportarCSV}
            >
              <Download size={17} />
              <span>Exportar movimientos (CSV)</span>
            </button>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => setModalAccion('restablecer')}
            >
              <RotateCcw size={17} />
              <span>Restablecer datos de ejemplo</span>
            </button>

            <button
              type="button"
              className="btn-danger-outline"
              onClick={() => setModalAccion('borrar')}
            >
              <Trash2 size={17} />
              <span>Borrar todos los datos</span>
            </button>
          </div>
        </article>

        {/* 4. Acerca de */}
        <article className="card settings-card">
          <div className="settings-card-header">
            <div className="settings-icon-badge" aria-hidden="true">
              <Info size={20} />
            </div>
            <div>
              <h2 className="section-title">Acerca de</h2>
              <p className="summary-card-subtext">
                Amigo Financiero · Versión 1.0.0
              </p>
            </div>
          </div>

          <p className="about-description">
            Aplicación web de finanzas personales diseñada para registrar ingresos y gastos, controlar presupuestos, visualizar reportes y alcanzar metas de ahorro.
          </p>

          <dl className="about-details">
            <div className="about-detail-row">
              <dt>Desarrollado por</dt>
              <dd>Victoria Angélica Galarza Pérez</dd>
            </div>
            <div className="about-detail-row">
              <dt>Materia</dt>
              <dd>Desarrollo de Aplicaciones Web en la Nube y Móviles</dd>
            </div>
            <div className="about-detail-row">
              <dt>Profesor</dt>
              <dd>Prof. Zeus Emanuel Gutiérrez Cobian</dd>
            </div>
            <div className="about-detail-row">
              <dt>Institución</dt>
              <dd>CUCEI – Universidad de Guadalajara</dd>
            </div>
            <div className="about-detail-row">
              <dt>Calendario</dt>
              <dd>2026B</dd>
            </div>
          </dl>
        </article>
      </div>

      <ModalConfirmacion
        abierto={modalAccion !== null}
        titulo={
          modalAccion === 'borrar'
            ? 'Borrar todos los datos'
            : 'Restablecer datos de ejemplo'
        }
        mensaje={
          modalAccion === 'borrar'
            ? '¿Seguro que quieres borrar todos los datos? Se eliminarán tus movimientos, metas, nombre y presupuesto. Esta acción no se puede deshacer.'
            : '¿Seguro que quieres restablecer los datos de ejemplo? Se reemplazarán tus movimientos y metas actuales.'
        }
        textoConfirmar={
          modalAccion === 'borrar' ? 'Borrar todo' : 'Restablecer'
        }
        onConfirmar={handleConfirmarModal}
        onCancelar={() => setModalAccion(null)}
      />
    </section>
  );
}
