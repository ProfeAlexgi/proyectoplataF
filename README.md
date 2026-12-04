# LoginApp — Proyecto Final Plataformas de Desarrollo

Aplicación full-stack con **Angular 17** y **Node.js / Express / MySQL** (`agencia` / `clientes`), extendida con navegación por pestañas sin recarga, tabla dinámica con 5+ registros iniciales, validaciones por campo, buscador/filtro, ordenamiento por columnas y edición/eliminación de registros.

---

## Análisis inicial

* **¿Qué hace el proyecto?**
  Permite iniciar sesión mediante validación contra un servicio de clientes y administrar el registro de clientes para la agencia. En su estado base contaba con el componente de login (`/login`) y el formulario de registro de cliente (`/cliente`) conectado por `HttpClient` a un servidor Express en `http://localhost:3000/api/clientes`.
* **Tecnologías que usa:**
  * **Frontend:** Angular 17.3 (componentes standalone, enrutamiento con `RouterOutlet`, `ReactiveFormsModule` / `FormsModule`, `HttpClient`), TypeScript 5.4, HTML5 y CSS3.
  * **Backend:** Node.js, Express 5, `cors` y `mysql2` con base de datos `agencia` y tabla `clientes`.
* **Estructura de carpetas:**
  ```text
  ├── backend/
  │   ├── package.json
  │   └── server.js              # API Express y conexión a MySQL (BD agencia, tabla clientes)
  ├── src/
  │   ├── app/
  │   │   ├── app.component.*    # Componente raíz con router-outlet
  │   │   ├── app.config.ts      # Configuración de router y HttpClient
  │   │   ├── app.routes.ts      # Rutas /login y /cliente
  │   │   ├── cliente-form/      # Pestañas (Registros / Nuevo registro), tabla dinámica y formulario
  │   │   └── login/             # Inicio de sesión
  │   ├── index.html
  │   └── styles.css
  ├── angular.json
  ├── package.json
  └── README.md
  ```

---

## Cambios del proyecto final

1. **Tabla dinámica de clientes (`Fase 2`):**
   * Renderizada en `src/app/cliente-form/cliente-form.component.html` y `.ts` a partir de un arreglo tipado de objetos (`clientes`) con **5 registros iniciales** y **8 columnas** (`ID`, `Nombre completo`, `Cédula`, `Correo`, `Teléfono`, `Sexo`, `Fecha nac.`, `Acciones`).
   * Estructura semántica con `<thead>` y `<tbody>`, estilos coherentes con el diseño *glassmorphism* de la aplicación y botón **Eliminar** por fila.
2. **Navegación por pestañas y formulario con validaciones (`Fase 3`):**
   * Pestañas **Registros** y **Nuevo registro** sin recargar la página, resaltando la pestaña activa.
   * Formulario con **8 campos** y distintos tipos de entrada (`text`, `email`, `tel`, `select`, `date`, `checkbox`), validaciones obligatorias y de formato de correo con mensajes de error visibles **junto a cada campo**.
   * Al guardar un registro válido, se añade a la tabla, se limpia el formulario, se muestra confirmación y se cambia automáticamente a la pestaña **Registros**.
3. **Retos extra implementados:**
   * **Buscador y filtro:** Búsqueda en tiempo real por nombre, cédula o correo y filtro por sexo.
   * **Ordenamiento:** Clic en los encabezados de columna para ordenar ascendente o descendentemente.
   * **Editar registro:** Botón **Editar** en cada fila que carga los datos en el formulario para actualizar el registro existente.

---

## Cómo probarlo

1. Instalar dependencias del frontend (y opcionalmente del backend si usarás MySQL):
   ```bash
   npm install
   ```
2. Ejecutar el servidor de desarrollo de Angular:
   ```bash
   ng serve
   ```
3. Abrir `http://localhost:4200/cliente` (o iniciar sesión desde `/login`).
4. Probar la pestaña **Registros** (buscador, filtro, ordenamiento por columnas, editar y eliminar) y la pestaña **Nuevo registro** (validaciones de campos vacíos/correo inválido y guardado directo en la tabla).
Rama de entrega: feature/tabla-formulario
