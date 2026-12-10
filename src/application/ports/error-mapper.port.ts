/**
 * Puerto de salida para traducir errores de dominio y de aplicación a una
 * representación HTTP segura.
 *
 * La capa de aplicación define el contrato y la infraestructura aporta el
 * adaptador concreto. Así el núcleo no conoce Express, el objeto Response ni
 * los detalles del mapeo de estados: solo recibe un estado y un cuerpo listos
 * para serializar.
 */

export const ERROR_MAPPER_PORT = Symbol('ERROR_MAPPER_PORT');

/** Cuerpo uniforme de error que consumen los clientes HTTP. */
export interface HttpErrorBodyRepresentation {
  error: {
    code: string;
    message: string;
    fields?: Record<string, string>;
  };
}

/** Representación neutral de una respuesta de error ya traducida. */
export interface HttpErrorResponse {
  status: number;
  body: HttpErrorBodyRepresentation;
}

/**
 * Traduce cualquier error capturado por el pipeline HTTP a una respuesta con
 * estado y cuerpo seguros para exponer al cliente, sin filtrar mensajes
 * internos ni trazas de ejecución.
 */
export interface ErrorMapperPort {
  map(error: unknown): HttpErrorResponse;
}

export type HttpErrorRepresentation = HttpErrorResponse;
export type ErrorMapper = ErrorMapperPort;
export type HttpErrorMapperPort = ErrorMapperPort;