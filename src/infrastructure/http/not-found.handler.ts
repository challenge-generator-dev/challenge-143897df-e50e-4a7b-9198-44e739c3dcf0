import type { RequestHandler } from 'express';

/**
 * Código de error estable para las solicitudes que no coinciden con ninguna ruta.
 * Se mantiene fuera del catálogo de ValidationError porque no es un fallo de
 * entrada del cliente, sino de direccionamiento.
 */
export const ROUTE_NOT_FOUND_CODE = 'ROUTE_NOT_FOUND';

export const DEFAULT_NOT_FOUND_MESSAGE = 'La ruta solicitada no existe en este servicio.';

/**
 * Cuerpo uniforme de error, alineado con la convención { error: { code, message } }
 * del proyecto: nunca expone stack ni mensajes internos.
 */
export interface NotFoundErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export interface NotFoundHandlerOptions {
  /** Mensaje público; si llega vacío o con solo espacios se usa el mensaje por defecto. */
  message?: string;
  /** Rutas técnicas que no deben generar ruido de respuesta, por ejemplo /favicon.ico. */
  ignoredPaths?: readonly string[];
}

export function normalizeNotFoundMessage(message?: string): string {
  const trimmed = message?.trim();
  return trimmed !== undefined && trimmed.length > 0 ? trimmed : DEFAULT_NOT_FOUND_MESSAGE;
}

export function isIgnoredPath(path: string, ignoredPaths: readonly string[]): boolean {
  return ignoredPaths.some(
    (candidate) =>
      candidate.length > 0 && (path === candidate || path.startsWith(`${candidate}/`)),
  );
}

export function buildNotFoundBody(message: string): NotFoundErrorBody {
  return {
    error: {
      code: ROUTE_NOT_FOUND_CODE,
      message,
    },
  };
}

/**
 * Construye el middleware de cierre para peticiones sin ruta.
 * Las rutas ignoradas responden 204 sin cuerpo para no contaminar el contrato
 * de errores; el resto recibe 404 con el sobre de error estándar.
 * Los parámetros se tipan por contextualización del contrato RequestHandler.
 */
export function createNotFoundHandler(options: NotFoundHandlerOptions = {}): RequestHandler {
  const message = normalizeNotFoundMessage(options.message);
  const ignoredPaths = options.ignoredPaths ?? [];

  return function notFoundHandler(request, response): void {
    if (isIgnoredPath(request.path, ignoredPaths)) {
      response.status(204).end();
      return;
    }

    response.status(404).json(buildNotFoundBody(message));
  };
}

/**
 * Handler listo para montar al final de la cadena de rutas de Express.
 * Debe registrarse después de los routers de negocio y antes del manejador
 * centralizado de errores.
 */
export const notFoundHandler: RequestHandler = createNotFoundHandler();

export default notFoundHandler;