// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { InputValidatorPort } from '../../application/ports/input-validator.port';

export type ProductValidationSource = 'body' | 'params';

export interface ProductValidationMiddlewareOptions {
  validator: InputValidatorPort;
  source: ProductValidationSource;
}

type ValidatorMethod = (input: unknown) => unknown;

interface SelectedValidator {
  method: ValidatorMethod;
  expectsIdentifier: boolean;
}

type RequestWithValidatedInput = Request & {
  validated?: unknown;
  validatedInput?: unknown;
  validatedBody?: unknown;
  validatedParams?: unknown;
  validatedId?: unknown;
  sanitizedInput?: unknown;
};

function findMethod(
  validator: InputValidatorPort,
  names: readonly string[],
): ValidatorMethod | undefined {
  const candidate = validator as unknown as Record<string, unknown>;

  for (const name of names) {
    const method = candidate[name];
    if (typeof method === 'function') {
      return method as ValidatorMethod;
    }
  }

  return undefined;
}

function selectValidator(
  validator: InputValidatorPort,
  source: ProductValidationSource,
): SelectedValidator {
  if (typeof validator === 'function') {
    return {
      method: validator as unknown as ValidatorMethod,
      expectsIdentifier: false,
    };
  }

  const genericMethod = findMethod(validator, ['validate', 'validateInput']);
  if (genericMethod) {
    return { method: genericMethod, expectsIdentifier: false };
  }

  if (source === 'body') {
    const bodyMethod = findMethod(validator, [
      'validateProductInput',
      'validateCreate',
    ]);

    if (bodyMethod) {
      return { method: bodyMethod, expectsIdentifier: false };
    }
  } else {
    const identifierMethod = findMethod(validator, [
      'validateProductId',
      'validateId',
    ]);

    if (identifierMethod) {
      return { method: identifierMethod, expectsIdentifier: true };
    }
  }

  throw new TypeError('El validador de entrada no expone una operación compatible.');
}

function extractIdentifier(payload: unknown): unknown {
  if (payload !== null && typeof payload === 'object' && 'id' in payload) {
    return (payload as { id: unknown }).id;
  }

  return payload;
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return (
    value !== null &&
    (typeof value === 'object' || typeof value === 'function') &&
    typeof (value as { then?: unknown }).then === 'function'
  );
}

function attachValidatedInput(
  request: Request,
  response: Response,
  source: ProductValidationSource,
  value: unknown,
): void {
  const validatedRequest = request as RequestWithValidatedInput;

  validatedRequest.validated = value;
  validatedRequest.validatedInput = value;
  validatedRequest.sanitizedInput = value;

  if (source === 'body') {
    validatedRequest.validatedBody = value;
    validatedRequest.body = value;
  } else {
    validatedRequest.validatedParams = value;

    if (typeof value === 'number') {
      validatedRequest.validatedId = value;
    } else if (value !== null && typeof value === 'object') {
      validatedRequest.params = value as Request['params'];
    }
  }

  if (response.locals) {
    const locals = response.locals as Record<string, unknown>;
    locals.validated = value;
    locals.validatedInput = value;
    locals[source === 'body' ? 'validatedBody' : 'validatedParams'] = value;
  }
}

export function productValidationMiddleware(
  options: ProductValidationMiddlewareOptions,
): RequestHandler {
  throw new Error('TODO(reto): productValidationMiddleware');
}

export const createProductValidationMiddleware = productValidationMiddleware;

export default productValidationMiddleware;