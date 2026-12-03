# 💰 Amigo Financiero

Aplicación web de finanzas personales que te ayuda a registrar tus ingresos y gastos, organizarlos por categoría, cumplir tus metas de ahorro y entender en qué se va tu dinero.

🔗 **Demo en línea:** [https://amigo-financiero.vercel.app](https://amigo-financiero.vercel.app)
📂 **Repositorio:** [https://github.com/victoriagalarza/amigo-financiero](https://github.com/victoriagalarza/amigo-financiero)

![Pantalla de inicio](docs/capturas/inicio.png)

---

## 📋 Tabla de contenido

1. [Descripción general](#-descripción-general)
2. [Problema que resuelve](#-problema-que-resuelve)
3. [Integrante y roles](#-integrante-y-roles)
4. [Tecnologías utilizadas](#️-tecnologías-utilizadas)
5. [Uso de Inteligencia Artificial](#-uso-de-inteligencia-artificial)
6. [Funcionalidades principales](#-funcionalidades-principales)
7. [Estructura del proyecto](#-estructura-del-proyecto)
8. [Instalación y ejecución](#️-instalación-y-ejecución)
9. [Diagrama de pantallas](#️-diagrama-de-pantallas)
10. [Capturas de pantalla](#-capturas-de-pantalla)
11. [Conclusiones](#-conclusiones)

---

## 📖 Descripción general

**Amigo Financiero** es una aplicación web responsiva que funciona como un asistente personal de finanzas. Permite:

- Registrar **ingresos y gastos** con categoría, fecha, método de pago y descripción.
- Consultar un **dashboard** con el balance, los ingresos y gastos del mes y una gráfica de gastos por categoría.
- Revisar el **historial** completo con búsqueda, filtros y orden.
- Crear **metas de ahorro** y darles seguimiento con abonos y barras de progreso.
- Analizar **reportes** con gráficas por periodo y consejos generados a partir de los datos.
- Definir un **presupuesto mensual** con alertas, y **exportar** los movimientos a CSV.

Toda la información se guarda en el navegador mediante `localStorage`, por lo que no se necesita crear cuenta ni configurar una base de datos. La aplicación incluye datos de ejemplo para poder probarla desde el primer momento.

---

## 🎯 Problema que resuelve

Muchos estudiantes y personas jóvenes no saben en qué se les va el dinero. Los gastos pequeños y constantes (comida, transporte, suscripciones, salidas) se acumulan sin que se note, y al final del mes el dinero no alcanza o no se logró ahorrar. Llevar el control en una libreta o en una hoja de cálculo es tedioso y casi nadie lo mantiene.

**Amigo Financiero** resuelve esto con una herramienta sencilla y visual que permite:

- Saber en todo momento **cuánto dinero hay disponible**.
- Identificar **en qué categorías se gasta más**.
- **Planear y alcanzar metas** de ahorro concretas.
- Recibir **alertas** al acercarse al límite del presupuesto.

---

## 👩‍💻 Integrante y roles

| Integrante | Roles |
|---|---|
| **Victoria Angélica Galarza Pérez** | Líder técnica y repositorio · Frontend y pantallas · Funcionalidad y lógica · UI, README y evidencias |

> Proyecto desarrollado de manera individual, por lo que la integrante cubrió los cuatro roles sugeridos: creación y organización del repositorio, construcción de pantallas y navegación, implementación de formularios, filtros y lógica de datos, así como el diseño, la documentación, el diagrama y las evidencias.

**Materia:** Desarrollo de Aplicaciones Web en la Nube y Móviles
**Profesor:** Zeus Emanuel Gutiérrez Cobian
**Institución:** CUCEI – Universidad de Guadalajara
**Calendario:** 2026B

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| [React](https://react.dev) | Biblioteca para construir la interfaz con componentes |
| [Vite](https://vite.dev) | Herramienta de desarrollo y compilación |
| [React Router](https://reactrouter.com) | Navegación entre pantallas |
| [Recharts](https://recharts.org) | Gráficas de dona, barras y línea |
| [Lucide React](https://lucide.dev) | Íconos |
| Context API + `localStorage` | Estado global y persistencia de datos |
| CSS | Estilos y diseño responsivo |
| Git y GitHub | Control de versiones |
| [Vercel](https://vercel.com) | Despliegue en la nube |

---

## 🤖 Uso de Inteligencia Artificial

### Herramientas utilizadas

- **Google Antigravity:** entorno de desarrollo con agente de IA. Se usó para generar y modificar el código de la aplicación a partir de prompts detallados, revisando el plan del agente antes de cada implementación.
- **Claude (Anthropic):** se usó como apoyo para planear el proyecto por fases, redactar los prompts para el agente, resolver dudas y elaborar la documentación.
- **Replit:** se intentó al inicio, pero se descartó al alcanzar el límite de uso del plan gratuito.

### Metodología

En lugar de pedir toda la aplicación en un solo prompt, el desarrollo se dividió en **fases**. Cada fase tuvo su propio prompt y, al terminar, se revisó el resultado, se corrigieron detalles mediante nuevas instrucciones al agente y se hizo un commit. Así se mantuvo el control sobre lo que se generaba y quedó registrado el avance real en el historial de GitHub.

### Prompts principales

| Fase | Prompt (resumen) | Resultado |
|---|---|---|
| 3. Estructura base | Crear un proyecto React + Vite en la raíz, sin backend; carpetas `components`, `pages`, `context`, `data` y `utils`; rutas; paleta de colores; menú lateral y barra inferior en móvil; contexto con `localStorage`; datos de ejemplo relativos a la fecha actual; pie de página con datos del proyecto. | Estructura navegable con 6 pantallas, datos de ejemplo y pie de página. |
| 4. Diseño visual | Crear componentes reutilizables (`TarjetaResumen`, `ItemMovimiento`, `BarraProgreso`, `TarjetaMeta`, `EncabezadoPagina`, `EstadoVacio`) y maquetar cada pantalla: dashboard con gráfica de dona, formulario con chips de categorías, historial agrupado por fecha, detalle, metas y reportes. | Interfaz completa y responsiva. |
| 5. Funcionalidad principal | Formulario controlado con validaciones, registro y edición de movimientos, notificaciones (toast), búsqueda sin acentos, filtros combinables, orden, modal de confirmación para eliminar y persistencia. | Flujo completo de registrar, consultar, editar y eliminar. |
| 6.1 Metas | Crear metas con validaciones, abonar con límite, botón "Completar meta", metas vencidas, ahorro mensual sugerido y pestañas Todas / Activas / Cumplidas. | Módulo de metas funcional. |
| 6.2 Reportes | Selector de periodo, gráfica de barras y de línea, top 5 de categorías con navegación al historial filtrado e indicadores con consejos automáticos. | Reportes interactivos. |
| 6.3 Ajustes | Nombre de usuario, presupuesto mensual con alertas, exportación a CSV compatible con Excel, restablecer o borrar datos y sección "Acerca de". | Pantalla de ajustes y presupuesto. |

> Los prompts completos se encuentran en [`docs/prompts.md`](docs/prompts.md).

### Iteraciones

La aplicación se construyó de forma **incremental**: cada prompt partía del resultado del anterior y le agregaba una capa nueva (estructura → diseño → funcionalidad principal → metas → reportes → ajustes), con la instrucción explícita de conservar lo que ya existía.

Al terminar cada fase se hicieron pruebas manuales antes de avanzar: validaciones del formulario, registro, edición y eliminación de movimientos, búsqueda y filtros, persistencia al recargar la página, abonos a metas, cambio de periodos en reportes, alertas de presupuesto y exportación a CSV. Además, cada prompt pedía al agente ejecutar `npm run build` para verificar que el proyecto compilara sin errores.

Al revisar la aplicación en el celular se detectaron detalles de diseño en la vista móvil, por lo que se le pidió al agente una iteración adicional para corregir el diseño responsivo.

---

## ✨ Funcionalidades principales

### 🏠 Inicio (dashboard)
- Saludo personalizado con el nombre del usuario.
- Tarjetas de **balance**, **ingresos del mes** y **gastos del mes**.
- Gráfica de dona de gastos por categoría.
- Barra de **presupuesto mensual** con alertas al 80% y al 100%.
- Últimos 5 movimientos y resumen de metas.

### ➕ Registrar / editar movimiento
- Selector de tipo (ingreso o gasto) con categorías que cambian según el tipo.
- Validaciones: monto mayor a 0, fecha no futura, categoría obligatoria y descripción de 3 a 100 caracteres.
- Advertencia si un gasto supera el balance disponible.
- El mismo formulario sirve para crear y para editar.

### 📜 Historial
- Búsqueda por descripción (sin importar mayúsculas ni acentos).
- Filtros combinables por tipo, categoría y mes, más orden por fecha o monto.
- Movimientos agrupados por fecha y resumen de totales filtrados.

### 🔍 Detalle de movimiento
- Información completa del movimiento.
- Botones para editar y para eliminar con modal de confirmación.

### 🎯 Metas de ahorro
- Crear metas con monto objetivo y fecha límite.
- Abonar con validación y barra de progreso.
- Ahorro mensual sugerido, días restantes y estados (activa, cumplida, vencida).

### 📊 Reportes
- Periodos de 3, 6 o 12 meses, o el año actual.
- Gráfica de barras de ingresos contra gastos y gráfica de línea del balance acumulado.
- Top 5 de categorías de gasto (al dar clic se abre el historial filtrado).
- Indicadores (porcentaje de ahorro, promedio mensual, mes con más gasto) y consejos automáticos.

### ⚙️ Ajustes
- Nombre de usuario y presupuesto mensual.
- Exportación de movimientos a CSV.
- Restablecer datos de ejemplo o borrar todos los datos.

---

## 📁 Estructura del proyecto

```
amigo-financiero/
├── docs/
│   ├── capturas/                        # Capturas de pantalla para el README
│   ├── amigo-financiero-diagrama.drawio # Diagrama editable
│   ├── diagrama.png                     # Diagrama exportado
│   └── prompts.md                       # Prompts completos usados con la IA
├── public/
├── src/
│   ├── components/        # Componentes reutilizables
│   │   ├── Layout.jsx           # Estructura general (menú + contenido + pie)
│   │   ├── Navbar.jsx           # Menú lateral y barra inferior móvil
│   │   ├── Footer.jsx           # Pie de página con datos del proyecto
│   │   ├── TarjetaResumen.jsx
│   │   ├── ItemMovimiento.jsx
│   │   ├── TarjetaMeta.jsx
│   │   ├── BarraProgreso.jsx
│   │   ├── EncabezadoPagina.jsx
│   │   ├── EstadoVacio.jsx
│   │   ├── Modal.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   └── FinanzasContext.jsx  # Estado global y persistencia en localStorage
│   ├── data/
│   │   ├── categorias.js        # Categorías con color e ícono
│   │   └── datosEjemplo.js      # Movimientos y metas de ejemplo
│   ├── pages/
│   │   ├── Inicio.jsx
│   │   ├── Registrar.jsx
│   │   ├── Historial.jsx
│   │   ├── DetalleMovimiento.jsx
│   │   ├── Metas.jsx
│   │   ├── Reportes.jsx
│   │   ├── Ajustes.jsx
│   │   └── NoEncontrado.jsx
│   ├── utils/
│   │   └── formato.js           # Formato de moneda MXN y fechas
│   ├── App.jsx                  # Definición de rutas
│   └── main.jsx                 # Punto de entrada
├── index.html
├── package.json
├── vercel.json                  # Rewrites para React Router en Vercel
└── vite.config.js
```

> Los nombres exactos de algunos archivos pueden variar ligeramente según lo generado por el agente.

### Modelo de datos

```js
// Movimiento
{ id, tipo: "ingreso" | "gasto", monto, categoria, fecha: "YYYY-MM-DD", descripcion, metodoPago }

// Meta de ahorro
{ id, nombre, montoObjetivo, montoAhorrado, fechaLimite }
```

---

## ⚙️ Instalación y ejecución

### Requisitos
- [Node.js](https://nodejs.org) 18 o superior
- [Git](https://git-scm.com)

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/victoriagalarza/amigo-financiero.git

# 2. Entrar a la carpeta
cd amigo-financiero

# 3. Instalar dependencias
npm install

# 4. Ejecutar en modo desarrollo
npm run dev
```

Abrir en el navegador la dirección que aparece en la terminal (normalmente `http://localhost:5173`).

### Otros comandos

```bash
npm run build     # Genera la versión de producción en la carpeta dist
npm run preview   # Sirve localmente la versión de producción
```

### Despliegue
El proyecto está desplegado en **Vercel** con la configuración predeterminada para Vite (`npm run build` y salida en `dist`). El archivo `vercel.json` redirige todas las rutas a `index.html` para que la navegación de React Router funcione al recargar la página.

---

## 🗺️ Diagrama de pantallas

El siguiente diagrama muestra cómo funciona la aplicación: las pantallas, la navegación entre ellas, las acciones del usuario, los formularios y modales, y cómo entran y salen los datos a través del estado global y `localStorage`.

![Diagrama de funcionamiento de pantallas](docs/diagrama.png)

Archivo editable: [`docs/amigo-financiero-diagrama.drawio`](docs/amigo-financiero-diagrama.drawio) (se abre en [app.diagrams.net](https://app.diagrams.net)).

---

## 📸 Capturas de pantalla

| Inicio | Registrar movimiento |
|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Registrar](docs/capturas/registrar.png) |

| Historial | Detalle |
|---|---|
| ![Historial](docs/capturas/historial.png) | ![Detalle](docs/capturas/detalle.png) |

| Metas de ahorro | Reportes |
|---|---|
| ![Metas](docs/capturas/metas.png) | ![Reportes](docs/capturas/reportes.png) |

| Ajustes | Vista móvil |
|---|---|
| ![Ajustes](docs/capturas/ajustes.png) | ![Móvil](docs/capturas/movil.png) |

---

## 🧠 Conclusiones

El desarrollo de **Amigo Financiero** mostró que las herramientas de IA aceleran enormemente la construcción de una aplicación web, pero también que la calidad del resultado depende de saber qué pedir y de revisar lo que se genera. Dividir el trabajo en fases, con prompts específicos para cada una, permitió mantener el control del proyecto, probar cada parte antes de avanzar y dejar un historial de commits que refleja el progreso real.

Además de reforzar conceptos de React como los componentes, el estado global con Context API, el enrutamiento y los formularios controlados, el proyecto permitió practicar un flujo de trabajo profesional completo: planeación, desarrollo asistido por IA, control de versiones, documentación y despliegue en la nube. La IA fue una gran herramienta de apoyo, pero entender, probar y corregir lo que construyó siguió siendo responsabilidad del desarrollador.

---

<p align="center">
  Desarrollado por <b>Victoria Angélica Galarza Pérez</b> · CUCEI – Universidad de Guadalajara · 2026B
</p>
