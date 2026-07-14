# Proxy + Auth Interceptor — Diseño

**Fecha:** 2026-07-14  
**Estado:** Aprobado

## Objetivo

Configurar un proxy de desarrollo que reenvíe peticiones `/api/*` al backend local en `localhost:3000`, e implementar un interceptor HTTP que añada el token JWT como header `Authorization: Bearer` en cada petición a esa ruta.

## Alcance

- Nuevo archivo `proxy.conf.json`
- Actualización de `angular.json` para referenciar el proxy
- Corrección y extensión de `AuthService`
- Implementación de lógica en `authInterceptorInterceptor`
- Registro de `HttpClient` + interceptor en `app.config.ts`

## Arquitectura

### Proxy (`proxy.conf.json`)

Archivo en la raíz del proyecto. Redirige todas las peticiones con prefijo `/api/` al backend local sin modificar el path.

```json
{
  "/api/*": {
    "target": "http://localhost:3000",
    "secure": false,
    "changeOrigin": true
  }
}
```

Referenciado en `angular.json` bajo `projects.frontend.architect.serve.configurations.development.proxyConfig`.

### `AuthService`

Único responsable del acceso al token JWT. Usa `localStorage` con la clave `auth_token`.

**Métodos:**
- `getToken(): string | null` — lee el token
- `setToken(token: string): void` — persiste el token
- `clearToken(): void` — elimina el token al cerrar sesión

### Interceptor (`authInterceptorInterceptor`)

Interceptor funcional (`HttpInterceptorFn`). Flujo:

1. Inyecta `AuthService` con `inject()`
2. Lee el token
3. Si hay token **y** la URL comienza con `/api/`, clona la petición con `Authorization: Bearer <token>`
4. Peticiones fuera de `/api/` pasan sin modificar

### `app.config.ts`

Registra `provideHttpClient(withInterceptors([authInterceptorInterceptor]))` en el array de `providers`.

## Archivos afectados

| Archivo | Acción |
|---|---|
| `proxy.conf.json` | Crear |
| `angular.json` | Modificar — añadir `proxyConfig` |
| `src/app/core/services/auth-service.ts` | Modificar — corregir decorator + añadir métodos |
| `src/app/core/interceptors/auth-interceptor-interceptor.ts` | Modificar — añadir lógica Bearer |
| `src/app/app.config.ts` | Modificar — registrar HttpClient + interceptor |

## Decisiones tomadas

- **Token en localStorage** — persiste entre sesiones; clave `auth_token`
- **Filtro por `/api/`** — peticiones externas no reciben el token
- **`AuthService` como fuente de verdad** — el interceptor no accede a localStorage directamente
- **Proxy solo en desarrollo** — `proxy.conf.json` se usa únicamente con `ng serve`
