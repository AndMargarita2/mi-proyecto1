/**
 * El backend corre en el puerto 8000 del MISMO equipo que sirve el frontend.
 *
 * Derivar el host de `window.location` (en vez de fijar "localhost") es lo que
 * permite abrir la app desde el celular: en el teléfono "localhost" sería el
 * teléfono, no tu Mac, y toda llamada a la API fallaría. Así, si entras por
 * http://192.168.100.74:4200 la API se resuelve sola a
 * http://192.168.100.74:8000 sin tocar código.
 */
function resolveApiUrl(): string {
  const { protocol, hostname } = window.location;
  return `${protocol}//${hostname}:8000`;
}

export const environment = {
  production: false,
  apiUrl: resolveApiUrl()
};
