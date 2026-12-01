/**
 * Convierte la ruta guardada en la BD ("img/platos/x.jpg" o una URL absoluta) en una URL que el navegador pueda cargar.
 * Las imágenes estáticas (/img/...) se piden al mismo origen de la app: nginx (o proxy.conf.json en ng serve) las reenvía al backend.
 */
export function urlRecurso(ruta: string): string {
  return /^https?:\/\//i.test(ruta) ? ruta : `/${ruta.replace(/^\/+/, '')}`;
}