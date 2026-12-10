// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ErrorRequestHandler } from 'express';
import type { ErrorMapperPort } from '../../application/ports/error-mapper.port';

export interface ErrorHandlerDependencies {
  readonly errorMapper: ErrorMapperPort;
}

export type ErrorHandlerDependency = ErrorHandlerDependencies | ErrorMapperPort;

export function createErrorHandler(
  dependencies?: ErrorHandlerDependency,
): ErrorRequestHandler {
  throw new Error('TODO(reto): createErrorHandler');
}

export const errorHandler = createErrorHandler;

export const createErrorHandlerMiddleware = createErrorHandler;

export default createErrorHandler;