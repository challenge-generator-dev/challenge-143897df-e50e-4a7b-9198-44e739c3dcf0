import type { NextFunction, Request, Response } from 'express';
import type { InputValidatorPort } from '../application/ports/input-validator.port';
import { ProductValidator } from '../application/validation/product.validator';
import { ValidationError } from '../domain/errors/validation-error';
import { productValidationMiddleware } from '../infrastructure/http/product-validation.middleware';

function captureValidationError(action: () => unknown): ValidationError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ValidationError);
    return error as ValidationError;
  }

  throw new Error('Se esperaba un ValidationError.');
}

function createResponseDouble(): Response & {
  status: jest.Mock;
  json: jest.Mock;
} {
  const response = {
    locals: {},
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockReturnValue(response);
  response.json.mockReturnValue(response);

  return response as unknown as Response & {
    status: jest.Mock;
    json: jest.Mock;
  };
}

describe('ProductValidator', () => {
  it('Valid create input is accepted and sanitized', () => {
    const validator = new ProductValidator();

    const result = validator.validateCreate({
      name: '  Teclado mecánico  ',
      price: 10.5,
      description: '  Teclado con switches azules  ',
      extra: 'debe descartarse',
    });

    expect(result.name).toBe('Teclado mecánico');
    expect(result.price).toBe(10.5);
    expect(result).not.toHaveProperty('extra');
  });

  it('Missing name is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ price: 10, description: 'Sin nombre' }),
    );

    expect(error.fields).toHaveProperty('name');
  });

  it('Non-positive or non-numeric price is rejected', () => {
    const validator = new ProductValidator();
    const invalidPrices: unknown[] = [-5, 'abc'];

    for (const price of invalidPrices) {
      const error = captureValidationError(() =>
        validator.validateCreate({ name: 'Producto', price }),
      );

      expect(error.fields).toHaveProperty('price');
    }
  });

  it('Price with more than two decimals is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ name: 'Producto', price: 10.999 }),
    );

    expect(error.fields).toHaveProperty('price');
  });

  it('Invalid product id is rejected', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateProductId('abc'),
    );

    expect(error.fields).toHaveProperty('id');
  });
});

describe('productValidationMiddleware', () => {
  it('Valid request attaches sanitized input and continues', () => {
    const sanitized = {
      name: 'Mouse inalámbrico',
      price: 25,
      description: 'Mouse recargable',
    };
    const validate = jest.fn().mockReturnValue(sanitized);
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'body',
    });
    const request = {
      body: { name: '  Mouse inalámbrico  ', price: '25', extra: true },
    } as unknown as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(validate).toHaveBeenCalledWith(request.body);
    expect(
      (request as Request & { validatedBody?: unknown }).validatedBody,
    ).toBe(sanitized);
    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith();
    expect(response.status).not.toHaveBeenCalled();
  });

  it('Invalid request forwards the validation error', () => {
    const validationError = new ValidationError('Entrada inválida.', {
      price: 'El precio no es válido.',
    });
    const validate = jest.fn().mockImplementation(() => {
      throw validationError;
    });
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'body',
    });
    const request = { body: { name: '', price: -1 } } as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(validationError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });

  it('Unexpected validator failure is forwarded unchanged', () => {
    const unexpectedError = new Error('Fallo interno del validador.');
    const validate = jest.fn().mockImplementation(() => {
      throw unexpectedError;
    });
    const validator = { validate } as unknown as InputValidatorPort;
    const middleware = productValidationMiddleware({
      validator,
      source: 'params',
    });
    const request = { params: { id: '7' } } as unknown as Request;
    const response = createResponseDouble();
    const next = jest.fn() as jest.MockedFunction<NextFunction>;

    middleware(request, response, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(unexpectedError);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});