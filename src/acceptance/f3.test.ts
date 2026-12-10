import { ValidationError } from '../domain/errors/validation-error';
import { HttpErrorMapper } from '../infrastructure/http/http-error.mapper';

describe('HttpErrorMapper', () => {
  it('Validation error maps to 400 with field details', () => {
    const mapper = new HttpErrorMapper();
    const fields = { price: 'El precio no puede ser negativo.' };
    const error = new ValidationError(
      'Revisa los datos del producto.',
      fields,
    );

    const result = mapper.map(error);

    expect(result.status).toBe(400);
    expect(result.body.error.code).toBe(error.code);
    expect(result.body.error.message).toBe(error.message);
    expect(result.body.error.fields).toEqual(fields);
  });

  it('Malformed JSON error maps to 400', () => {
    const mapper = new HttpErrorMapper();
    const error = Object.assign(
      new SyntaxError('Unexpected token } in JSON at position 18'),
      {
        status: 400,
        statusCode: 400,
        type: 'entity.parse.failed',
      },
    );

    const result = mapper.map(error);

    expect(result.status).toBe(400);
    expect(result.body.error.code).toBe('MALFORMED_JSON');
    expect(result.body.error.message).toMatch(/json/i);
  });

  it('Unknown error maps to 500', () => {
    const mapper = new HttpErrorMapper();

    const result = mapper.map(new Error('Fallo inesperado.'));

    expect(result.status).toBe(500);
    expect(result.body.error.code).toBe('INTERNAL_ERROR');
    expect(result.body.error.message).toMatch(/error interno/i);
  });

  it('Unknown error response hides internal details', () => {
    const mapper = new HttpErrorMapper();
    const sensitiveMessage = 'No se pudo abrir la conexión con credenciales privadas.';
    const error = new Error(sensitiveMessage);
    error.stack = `Error: ${sensitiveMessage}\n    at privateOperation (/srv/app/secret.ts:10:5)`;

    const result = mapper.map(error);
    const serializedBody = JSON.stringify(result.body);

    expect(result.status).toBe(500);
    expect(serializedBody).not.toContain(sensitiveMessage);
    expect(serializedBody).not.toContain('privateOperation');
    expect(serializedBody).not.toContain('/srv/app/secret.ts');
    expect(result.body.error).not.toHaveProperty('stack');
  });
});