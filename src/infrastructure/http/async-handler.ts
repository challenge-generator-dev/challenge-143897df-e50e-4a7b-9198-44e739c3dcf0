// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, RequestHandler } from 'express';

/**
 * Firma de una ruta asíncrona: recibe exactamente los mismos argumentos que
 * un RequestHandler de Express y devuelve una promesa.
 */
export type AsyncRequestHandler = (...args: Parameters<RequestHandler>) => Promise<unknown>;

/**
 * Adapta un handler asíncrono al contrato de Express 4 y entrega cualquier
 * rechazo al middleware de errores sin escribir una respuesta parcial.
 */
export function asyncHandler(handler: AsyncRequestHandler): RequestHandler {
  throw new Error('TODO(reto): asyncHandler');
}

export default asyncHandler;