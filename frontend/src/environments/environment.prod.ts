/**
 * Configuración del build de producción (Cloudflare Pages).
 *
 * IMPORTANTE: Cloudflare Pages solo sirve archivos estáticos; no ejecuta
 * FastAPI. El frontend desplegado necesita que la API viva en algún host
 * público accesible por HTTPS.
 *
 * Para no tener que recompilar cada vez que cambie esa URL, se lee primero de
 * `window.__API_URL__`, que se puede definir con una línea en index.html:
 *
 *   <script>window.__API_URL__ = 'https://tu-api.ejemplo.com';</script>
 *
 * Mientras no exista ese backend, el valor por defecto apunta a localhost:
 * la interfaz carga y se ve completa, pero las llamadas a la API fallarán.
 */
declare global {
  interface Window {
    __API_URL__?: string;
  }
}

function resolveApiUrl(): string {
  const configured = typeof window !== 'undefined' ? window.__API_URL__ : undefined;
  return configured?.replace(/\/+$/, '') || 'http://localhost:8000';
}

export const environment = {
  production: true,
  apiUrl: resolveApiUrl()
};
