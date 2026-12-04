# LoginApp

Aplicacion Angular para iniciar sesion y administrar registros de clientes de una agencia.

## Analisis inicial

### Que hace el proyecto

- Presenta una pantalla de inicio de sesion.
- Consulta usuarios desde una API de Postman Mock.
- Permite navegar al registro de clientes.
- Guarda clientes en una base de datos MySQL a traves de un backend Express.
- Muestra y administra los clientes mediante una tabla dinamica.

### Tecnologias

- Angular 17 y TypeScript.
- HTML y CSS responsive.
- Express 5 y Node.js.
- MySQL mediante `mysql2`.
- RxJS y Angular HttpClient.

### Estructura principal

- `src/app/login/`: componente de inicio de sesion.
- `src/app/cliente-form/`: pestañas de registros y formulario de clientes.
- `src/app/app.routes.ts`: rutas de la aplicacion.
- `src/app/app.config.ts`: configuracion de router y HttpClient.
- `backend/server.js`: API REST y conexion con MySQL.
- `backend/package.json`: dependencias del backend.

## Ejecucion

### Frontend

```bash
npm install
npm start
```

Abrir `http://localhost:4200`.

### Backend

Se requiere MySQL activo. El backend utiliza por defecto `localhost`, usuario `root` y contraseña vacía, que es la configuración habitual de XAMPP.

Si MySQL tiene otra contraseña configurada, iniciarlo con:

```bash
$env:MYSQL_PASSWORD="tu_contraseña"
node server.js
```

```bash
cd backend
npm install
node server.js
```

La API queda disponible en `http://localhost:3000`.

## Cambios del proyecto final

- Navegacion por pestañas sin recarga.
- Tabla dinamica generada desde un arreglo y sincronizada con la API.
- Al menos cinco columnas y una columna de acciones.
- Eliminacion de registros.
- Formulario con validaciones y mensajes junto a cada campo.
- Conexion del nuevo registro con la tabla y mensaje de confirmacion.
