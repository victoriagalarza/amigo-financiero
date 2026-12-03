# 🤖 Prompts utilizados con IA – Amigo Financiero

**Proyecto final** · Desarrollo de Aplicaciones Web en la Nube y Móviles  
Victoria Angélica Galarza Pérez · Prof. Zeus Emanuel Gutiérrez Cobian  
CUCEI – Universidad de Guadalajara · Calendario 2026B

- **Herramienta de desarrollo:** Google Antigravity (Agent)
- **Apoyo para planeación y redacción de prompts:** Claude (Anthropic)
- **Nota:** se intentó iniciar el proyecto en Replit, pero se cambió a Google Antigravity al alcanzar el límite de uso del plan gratuito.

## Índice

- [1. FASE 3 – ESTRUCTURA BASE](#1-fase-3--estructura-base)
- [2. FASE 4 – DISEÑO VISUAL](#2-fase-4--diseño-visual)
- [3. FASE 5 – FUNCIONALIDAD PRINCIPAL](#3-fase-5--funcionalidad-principal)
- [4. FASE 6.1 – METAS DE AHORRO](#4-fase-61--metas-de-ahorro)
- [5. FASE 6.2 – REPORTES INTERACTIVOS](#5-fase-62--reportes-interactivos)
- [6. FASE 6.3 – AJUSTES Y PRESUPUESTO](#6-fase-63--ajustes-y-presupuesto)
- [7. CORRECCIÓN – VISTA MÓVIL](#7-corrección--vista-móvil)

---

## 1. FASE 3 – ESTRUCTURA BASE

```text
Crea desde cero, en esta carpeta, la estructura base de una aplicación web de
finanzas personales llamada "Amigo Financiero". En esta primera etapa SOLO
quiero la estructura, el layout, la navegación, los datos y el pie de página.
Las pantallas tendrán contenido básico; las desarrollaré a detalle después.

CREACIÓN DEL PROYECTO
- Inicializa el proyecto en ESTA carpeta con:
  npm create vite@latest . -- --template react
- React + Vite con JavaScript (sin TypeScript), package.json en la raíz.
- Solo frontend: sin backend, sin Express, sin base de datos.
  Se desplegará en Vercel como sitio estático (npm run build → carpeta dist).
- Agrega un vercel.json en la raíz con un rewrite de todas las rutas a
  /index.html para que React Router funcione al recargar.
- Verifica que exista un .gitignore que excluya node_modules y dist.

LIBRERÍAS
- react-router-dom (navegación), recharts (gráficas, se usarán después),
  lucide-react (íconos). CSS normal.

ORGANIZACIÓN DE CARPETAS
src/
  components/   → Navbar (menú), Footer, Layout y componentes reutilizables
  pages/        → Inicio, Registrar, Historial, DetalleMovimiento, Metas, Reportes, NoEncontrado
  context/      → FinanzasContext (estado global)
  data/         → categorias.js y datosEjemplo.js
  utils/        → formato.js (moneda MXN y fechas en español)

RUTAS
/                 → Inicio (dashboard)
/registrar        → Registrar movimiento
/editar/:id       → Registrar movimiento en modo edición
/historial        → Historial de movimientos
/movimiento/:id   → Detalle de movimiento
/metas            → Metas de ahorro
/reportes         → Reportes
*                 → página 404 con botón para volver al inicio

DISEÑO GENERAL
- Paleta: verde esmeralda #10B981 (principal), azul marino #1E293B (menú),
  fondo #F8FAFC, tarjetas blancas, rojo #EF4444 para gastos, verde #22C55E
  para ingresos, texto #0F172A.
- Tipografía "Inter" de Google Fonts. Bordes redondeados de 12px, sombras suaves.
- Responsivo: en computadora, menú lateral fijo a la izquierda con el logo
  "Amigo Financiero" y enlaces con íconos (Inicio, Registrar, Historial,
  Metas, Reportes); en celular, barra de navegación inferior con íconos.
- Resaltar el enlace de la pantalla activa.

DATOS
- categorias.js: categorías con nombre, color e ícono de lucide-react.
  Gastos: Comida, Transporte, Escuela, Entretenimiento, Servicios, Salud,
  Ropa, Otros. Ingresos: Beca, Trabajo, Apoyo familiar, Otros.
- Movimiento: { id, tipo: "ingreso" | "gasto", monto, categoria,
  fecha (YYYY-MM-DD), descripcion, metodoPago: "Efectivo" | "Débito" |
  "Crédito" | "Transferencia" }
- Meta: { id, nombre, montoObjetivo, montoAhorrado, fechaLimite }
- datosEjemplo.js: unos 25 movimientos realistas de un estudiante
  universitario en México, repartidos en los últimos 6 meses CALCULADOS A
  PARTIR DE LA FECHA ACTUAL (el mes actual siempre debe tener datos), y 2 metas:
  "Laptop nueva" y "Viaje de vacaciones".

ESTADO GLOBAL (FinanzasContext)
- Guarda movimientos y metas en localStorage; si está vacío, carga los datos
  de ejemplo.
- Funciones: agregarMovimiento, editarMovimiento, eliminarMovimiento,
  agregarMeta, abonarMeta, eliminarMeta, restablecerDatos.
- Valores calculados: totalIngresos, totalGastos, balance, ingresos y gastos
  del mes actual.

PANTALLAS (contenido básico por ahora)
- Cada página muestra su título y una breve descripción.
- Inicio: 3 tarjetas (Balance, Ingresos del mes, Gastos del mes) con datos del
  contexto y formato $1,250.00.
- Historial: lista simple de los movimientos.

PIE DE PÁGINA (en todas las pantallas)
- "Amigo Financiero © [año actual con JavaScript]"
- "Desarrollado por Victoria Angélica Galarza Pérez"
- "Desarrollo de Aplicaciones Web en la Nube y Móviles"
- "Prof. Zeus Emanuel Gutiérrez Cobian"
- "CUCEI – Universidad de Guadalajara · Calendario 2026B"

Al terminar, ejecuta npm run build para verificar que no haya errores y
después npm run dev para revisar la app en el navegador.
```

---

## 2. FASE 4 – DISEÑO VISUAL

```text
Ahora vamos a trabajar el DISEÑO VISUAL de "Amigo Financiero". Mantén la
estructura, rutas, contexto y estilos que ya existen. En esta etapa solo
diseño y maquetación; la lógica de formularios, filtros, edición y
eliminación la haremos en el siguiente paso.

1. COMPONENTES REUTILIZABLES (en src/components/)
- TarjetaResumen: ícono, título, monto grande y un texto secundario. Variantes
  de color: balance (verde esmeralda), ingreso (verde), gasto (rojo).
- ItemMovimiento: fila con el ícono de la categoría en un círculo de su color,
  descripción, categoría y fecha debajo, y el monto a la derecha en verde con
  "+" si es ingreso o en rojo con "−" si es gasto. Debe ser clicable y llevar a
  /movimiento/:id.
- BarraProgreso: barra con porcentaje y color según el avance
  (menos de 50% naranja, de 50% a 99% azul, 100% verde).
- TarjetaMeta: nombre de la meta, montoAhorrado / montoObjetivo, BarraProgreso,
  fecha límite y días restantes.
- EncabezadoPagina: título, subtítulo y un espacio opcional para un botón a la
  derecha.
- EstadoVacio: ícono, mensaje y botón, para cuando no haya datos.

2. INICIO (dashboard)
- Saludo: "¡Hola! Este es tu resumen de [mes actual en español]".
- Las 3 TarjetaResumen en fila (en celular, una debajo de otra).
- Gráfica de dona (recharts) con los gastos del mes actual por categoría,
  usando el color de cada categoría, con leyenda y el total en el centro.
- Sección "Últimos movimientos" con los 5 más recientes (ItemMovimiento) y un
  enlace "Ver todos" a /historial.
- Sección "Mis metas" con las metas en versión compacta y enlace a /metas.
- Botón destacado "+ Agregar movimiento" que lleva a /registrar.

3. REGISTRAR MOVIMIENTO (solo maquetación del formulario)
- Selector tipo Ingreso / Gasto con dos botones grandes tipo interruptor
  (verde para ingreso, rojo para gasto).
- Campo de monto grande con el signo $ al inicio.
- Categorías mostradas como chips/botones con ícono y color (cambian según el
  tipo elegido).
- Campos de fecha, método de pago (select) y descripción (textarea con
  contador de caracteres, máximo 100).
- Botones "Guardar" y "Cancelar".
- Si la ruta es /editar/:id, el título debe decir "Editar movimiento".

4. HISTORIAL (solo maquetación)
- Barra superior con buscador (ícono de lupa), select de tipo, select de
  categoría, select de mes y select de orden.
- Lista de movimientos agrupada por fecha ("Hoy", "Ayer" o la fecha completa)
  usando ItemMovimiento.
- Al final, un resumen: número de movimientos, total de ingresos y total de
  gastos mostrados.

5. DETALLE DE MOVIMIENTO
- Tarjeta grande con el ícono de la categoría, monto destacado, tipo,
  categoría, fecha completa en español, método de pago y descripción.
- Botones "Editar", "Eliminar" y "Volver al historial".
- Si el id no existe, mostrar EstadoVacio con "Movimiento no encontrado".

6. METAS (solo maquetación)
- Cuadrícula de TarjetaMeta (3 columnas en computadora, 1 en celular).
- Cada tarjeta con botones "Abonar" y "Eliminar".
- Botón "+ Nueva meta" en el encabezado.
- Insignia "¡Meta cumplida! 🎉" cuando llegue al 100%.

7. REPORTES (solo maquetación con datos reales del contexto)
- Gráfica de barras (recharts) de ingresos contra gastos de los últimos 6
  meses (verde y rojo).
- Lista "¿En qué gasto más?" con las 5 categorías con más gasto, cada una con
  su monto y una barra proporcional.
- Tarjetas con: promedio de gasto mensual, porcentaje de ahorro
  ((ingresos - gastos) / ingresos) y el mes con más gasto.

DETALLES GENERALES
- Transiciones suaves en hover de tarjetas y botones.
- Todo debe verse bien en computadora y en celular.
- Usa siempre el formato de moneda $1,250.00 y fechas en español.

Al terminar, ejecuta npm run build para verificar que no haya errores.
```

---

## 3. FASE 5 – FUNCIONALIDAD PRINCIPAL

```text
Ahora implementa la FUNCIONALIDAD PRINCIPAL de "Amigo Financiero". Mantén el
diseño, los componentes y el contexto que ya existen; solo agrega la lógica.

1. FORMULARIO REGISTRAR / EDITAR MOVIMIENTO
- Formulario controlado con useState.
- Al cambiar el tipo (Ingreso/Gasto), mostrar solo las categorías de ese tipo
  y limpiar la categoría seleccionada.
- La fecha inicia con la fecha de hoy y el método de pago con "Efectivo".
- Validaciones al enviar (mensaje de error en rojo debajo de cada campo):
  · Monto: obligatorio, número mayor a 0, máximo 2 decimales y máximo 1,000,000.
  · Categoría: obligatoria.
  · Fecha: obligatoria y no puede ser posterior a hoy.
  · Descripción: obligatoria, entre 3 y 100 caracteres.
- Los errores se limpian cuando el usuario corrige el campo.
- Al guardar correctamente:
  · En /registrar: llamar a agregarMovimiento con un id único.
  · En /editar/:id: cargar los datos del movimiento al abrir la página y
    llamar a editarMovimiento al guardar.
  · Mostrar una notificación (toast) "Movimiento guardado correctamente" y
    redirigir a /historial.
- Si es gasto y el monto es mayor al balance actual, mostrar una advertencia
  amarilla: "Este gasto es mayor a tu balance disponible" (advertencia, no
  bloquea el guardado).
- "Cancelar" regresa a la página anterior.

2. NOTIFICACIONES (toast)
- Crea un componente Toast reutilizable (éxito en verde, error en rojo,
  información en azul) que aparezca en la esquina y desaparezca solo a los
  3 segundos. Úsalo desde el contexto para poder llamarlo en cualquier página.

3. HISTORIAL: búsqueda, filtros y orden
- Buscador por descripción (sin distinguir mayúsculas, minúsculas ni acentos),
  que filtre mientras se escribe.
- Filtro por tipo: Todos / Ingresos / Gastos.
- Filtro por categoría (las opciones cambian según el tipo elegido).
- Filtro por mes: "Todos" más los meses que tengan movimientos.
- Orden: más recientes, más antiguos, monto mayor y monto menor.
- Los filtros se combinan entre sí.
- Botón "Limpiar filtros".
- El resumen inferior (cantidad, total de ingresos y total de gastos) se
  actualiza según los filtros.
- Si no hay resultados, mostrar EstadoVacio: "No se encontraron movimientos"
  con botón para limpiar filtros.

4. DETALLE: editar y eliminar
- "Editar" lleva a /editar/:id.
- "Eliminar" abre un modal de confirmación propio (no uses window.confirm):
  "¿Seguro que quieres eliminar este movimiento? Esta acción no se puede
  deshacer." con botones "Cancelar" y "Eliminar".
- Al confirmar: llamar a eliminarMovimiento, mostrar el toast "Movimiento
  eliminado" y redirigir a /historial.

5. PERSISTENCIA
- Verifica que todos los cambios se guarden en localStorage y que se mantengan
  al recargar la página.
- Inicio, historial y reportes se actualizan automáticamente al agregar,
  editar o eliminar.

Al terminar, ejecuta npm run build para verificar que no haya errores.
```

---

## 4. FASE 6.1 – METAS DE AHORRO

```text
Implementa la funcionalidad completa de la pantalla METAS de "Amigo
Financiero". Mantén el diseño y componentes existentes.

1. NUEVA META
- El botón "+ Nueva meta" abre un modal con un formulario:
  · Nombre: obligatorio, entre 3 y 40 caracteres, sin repetir el nombre de
    otra meta.
  · Monto objetivo: obligatorio, mayor a 0.
  · Fecha límite: obligatoria y posterior a hoy.
  · Monto inicial ahorrado: opcional, mayor o igual a 0 y menor que el monto
    objetivo.
- Errores en rojo debajo de cada campo. Al guardar, cerrar el modal y mostrar
  el toast "Meta creada".

2. ABONAR
- El botón "Abonar" abre un modal que muestra cuánto falta para la meta y un
  campo de monto.
- Validaciones: mayor a 0 y no mayor a lo que falta. Incluye un botón
  "Completar meta" que llene automáticamente lo que falta.
- Al guardar, llamar a abonarMeta, actualizar la barra de progreso y mostrar
  el toast "Abono registrado".
- Si con ese abono la meta llega al 100%, mostrar el toast
  "¡Felicidades! Cumpliste tu meta 🎉" y la insignia "¡Meta cumplida!".
  Una meta cumplida ya no muestra el botón "Abonar".

3. ELIMINAR
- Usar el mismo modal de confirmación que en el detalle de movimiento.
  Toast "Meta eliminada".

4. EXTRAS
- Mostrar en cada tarjeta los días restantes; si ya pasó la fecha y no se
  cumplió, mostrar "Vencida" en rojo.
- Mostrar cuánto habría que ahorrar por mes para llegar a tiempo:
  (montoObjetivo - montoAhorrado) / meses restantes.
- Arriba de la cuadrícula, un resumen: total ahorrado en todas las metas,
  metas activas y metas cumplidas.
- Filtro con pestañas: Todas / Activas / Cumplidas.
- Si no hay metas, mostrar EstadoVacio con un botón para crear la primera.
- La sección "Mis metas" del Inicio se actualiza con los cambios.

Al terminar, ejecuta npm run build para verificar que no haya errores.
```

---

## 5. FASE 6.2 – REPORTES INTERACTIVOS

```text
Mejora la pantalla REPORTES de "Amigo Financiero" para que sea interactiva.
Mantén el diseño existente.

1. Selector de periodo arriba: "Últimos 3 meses", "Últimos 6 meses",
   "Últimos 12 meses" y "Este año". Todas las gráficas y tarjetas se
   recalculan según el periodo.
2. Gráfica de barras de ingresos contra gastos por mes, con tooltip que
   muestre los montos en formato $1,250.00.
3. Gráfica de línea del balance acumulado mes a mes.
4. "¿En qué gasto más?": top 5 categorías del periodo, con monto, porcentaje
   del total y barra proporcional del color de la categoría. Al dar clic en
   una categoría, navegar a /historial con ese filtro de categoría ya aplicado
   (pásalo por query string, por ejemplo ?categoria=Comida, y haz que el
   Historial lo lea al cargar).
5. Tarjetas de indicadores: total de ingresos, total de gastos, porcentaje de
   ahorro, promedio de gasto mensual y mes con más gasto.
6. Sección "Consejos de tu Amigo Financiero" con 2 o 3 mensajes generados
   según los datos. Por ejemplo:
   - Si el porcentaje de ahorro es menor a 10%: "Intenta ahorrar al menos el
     10% de tus ingresos".
   - Si una categoría supera el 30% del gasto: "Tu mayor gasto es [categoría],
     revisa si puedes reducirlo".
   - Si el ahorro es mayor o igual a 20%: "¡Excelente! Estás ahorrando más del 20%".
7. Si no hay datos en el periodo, mostrar EstadoVacio.

Al terminar, ejecuta npm run build para verificar que no haya errores.
```

---

## 6. FASE 6.3 – AJUSTES Y PRESUPUESTO

```text
Agrega una nueva pantalla AJUSTES a "Amigo Financiero" en la ruta /ajustes,
con enlace e ícono (engrane) en el menú lateral y en la barra inferior.
Mantén el diseño existente.

1. PERFIL
- Campo "Tu nombre". Se guarda en localStorage y el saludo del Inicio cambia a
  "¡Hola, [nombre]!" (si no hay nombre, solo "¡Hola!").

2. PRESUPUESTO MENSUAL
- Campo para definir un presupuesto mensual de gastos (opcional, mayor a 0).
- En el Inicio, si hay presupuesto, mostrar una tarjeta "Presupuesto del mes"
  con BarraProgreso de gastos del mes contra el presupuesto, y cuánto queda
  disponible.
- Alertas en esa tarjeta: a partir del 80%, aviso amarillo "Estás cerca de tu
  límite"; al llegar o pasar el 100%, aviso rojo "Superaste tu presupuesto".
- Al registrar un gasto que haga pasar el presupuesto, mostrar un toast de
  advertencia.

3. DATOS
- Botón "Exportar movimientos (CSV)" que descargue un archivo
  movimientos-amigo-financiero.csv con todas las columnas, compatible con Excel
  (UTF-8 con BOM para que se vean bien los acentos).
- Botón "Restablecer datos de ejemplo", con modal de confirmación.
- Botón "Borrar todos los datos", con modal de confirmación y texto en rojo.
- Ambos muestran un toast al terminar.

4. ACERCA DE
- Tarjeta con: nombre y versión de la app (1.0.0), una breve descripción, y
  los datos del proyecto: Victoria Angélica Galarza Pérez, Desarrollo de
  Aplicaciones Web en la Nube y Móviles, Prof. Zeus Emanuel Gutiérrez Cobian,
  CUCEI – Universidad de Guadalajara, Calendario 2026B.

Al terminar, ejecuta npm run build para verificar que no haya errores.
```

---

## 7. CORRECCIÓN – VISTA MÓVIL

```text
[Pega aquí el prompt que usaste para corregir la vista móvil]
```
