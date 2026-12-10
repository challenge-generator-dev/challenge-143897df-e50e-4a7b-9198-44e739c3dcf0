export type ValidationFields = Record<string, string>;

export interface ValidationErrorPayload {
  code: string;
  message: string;
  fields: ValidationFields;
}

/**
 * Error base para las reglas de validación del catálogo.
 * Los adaptadores HTTP pueden traducirlo sin conocer cada regla concreta.
 */
export class ValidationError extends Error {
  readonly code: string;
  readonly fields: ValidationFields;
  readonly statusCode = 400;
  readonly status = 400;

  constructor(message: string, fields?: ValidationFields, code?: string);
  constructor(code: string, message: string, fields?: ValidationFields);
  constructor(
    messageOrCode: string,
    fieldsOrMessage: ValidationFields | string = {},
    codeOrFields: string | ValidationFields = 'VALIDATION_ERROR',
  ) {
    super(typeof fieldsOrMessage === 'string' ? fieldsOrMessage : messageOrCode);

    if (typeof fieldsOrMessage === 'string') {
      this.code = messageOrCode;
      this.fields = typeof codeOrFields === 'object' ? { ...codeOrFields } : {};
    } else {
      this.code = typeof codeOrFields === 'string' ? codeOrFields : 'VALIDATION_ERROR';
      this.fields = { ...fieldsOrMessage };
    }

    this.name = new.target.name;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  hasFieldErrors(): boolean {
    return Object.keys(this.fields).length > 0;
  }

  toJSON(): ValidationErrorPayload {
    return {
      code: this.code,
      message: this.message,
      fields: { ...this.fields },
    };
  }
}