# AKME English (A2–B2)

App de inglés de AKME: unión de **The Fan** (A2 + B2) y **AKME English · Chimborazo** (B1–B2), con voces Microsoft (EE. UU. y Reino Unido), modo sin internet y PWA.

> **© 2026 Alex (alex1106fer-beep). Todos los derechos reservados.**
> Software propietario. No se permite copiar, clonar, publicar ni usar sin permiso escrito del propietario. Ver [LICENSE](LICENSE).

## Estructura
- `public/index.html`: la app completa (una sola página).
- `public/sw.js`: service worker para el modo sin internet.
- `public/audio/`: voces grabadas (us-f, us-m, gb-f, gb-m).
- `public/images/`: imágenes de vocabulario, historias y unidades.
- `wrangler.jsonc`: configuración para publicar en Cloudflare Workers.

## Candado de licencia
La app solo arranca en los dominios incluidos en una licencia **firmada digitalmente por el propietario** (bloque `<script id="akme-license">` en `index.html`). En cualquier otro sitio muestra `Error AKME-LIC-01: copia no autorizada`. Cambiar la lista de dominios a mano invalida la firma (`AKME-LIC-02/05`).

La herramienta para firmar licencias y la clave privada **no están en este repositorio**: las guarda el propietario fuera de GitHub.

## Publicar (solo el propietario)
```
npx wrangler deploy
```
