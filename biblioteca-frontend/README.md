# Biblioteca Frontend

Frontend Angular para la aplicación de Biblioteca Digital.

## Requisitos previos

- Node.js 22+ y npm instalados.
- Angular CLI 21 instalado globalmente: `npm install -g @angular/cli@21`
- Backend Spring Boot corriendo en `http://localhost:8081`.

## Ejecución

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar la aplicación:
   ```bash
   npm start
   ```
3. Abrir en el navegador:
   ```
   http://localhost:4200
   ```

## Configuración de proxy

El proyecto usa `proxy.conf.json` para redirigir las peticiones `/api` al backend en `http://localhost:8081`.

## API

La aplicación usa la API en `/api/v1`.

## Estructura

- `src/app/models/` — modelos TypeScript para usuario, libro, préstamo y requests.
- `src/app/services/` — servicios HTTP para autenticación, libros y préstamos.
- `src/app/interceptors/` — interceptor de autenticación Basic.
- `src/app/guards/` — rutas protegidas por autenticación y rol ADMIN.
- `src/app/pages/` — componentes de login, registro, libros y préstamos.

## Notas

- Reemplace el backend con el Spring Boot del laboratorio 1.
- La aplicación usa autenticación Basic en memoria para las peticiones autenticadas.
- El usuario ADMIN inicial es:
  - Cédula: `0000000000`
  - Contraseña: `admin123`
