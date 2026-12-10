import { ValidationError } from './validation-error';

export class InvalidProductNameError extends ValidationError {
  constructor(
    message = 'El nombre del producto no es válido.',
    fieldMessage: string = message,
  ) {
    super(message, { name: fieldMessage }, 'INVALID_PRODUCT_NAME');
  }
}

export class InvalidProductPriceError extends ValidationError {
  constructor(
    message = 'El precio del producto no es válido.',
    fieldMessage: string = message,
  ) {
    super(message, { price: fieldMessage }, 'INVALID_PRODUCT_PRICE');
  }
}

export class InvalidProductDescriptionError extends ValidationError {
  constructor(
    message = 'La descripción del producto no es válida.',
    fieldMessage: string = message,
  ) {
    super(message, { description: fieldMessage }, 'INVALID_PRODUCT_DESCRIPTION');
  }
}

export class InvalidProductInputError extends ValidationError {
  constructor(
    fields: Record<string, string>,
    message = 'Los datos del producto no son válidos.',
  ) {
    super(message, fields, 'INVALID_PRODUCT_INPUT');
  }
}

export class DuplicateProductNameError extends ValidationError {
  readonly productName?: string;

  constructor(productName?: string) {
    const message = productName
      ? `Ya existe un producto con el nombre "${productName}".`
      : 'Ya existe un producto con el mismo nombre.';

    super(message, { name: message }, 'DUPLICATE_PRODUCT_NAME');
    this.productName = productName;
  }
}

export class ProductNotFoundError extends Error {
  readonly code = 'PRODUCT_NOT_FOUND';
  readonly statusCode = 404;
  readonly status = 404;
  readonly productId: string;

  constructor(productId: string) {
    super(`No existe un producto con el identificador "${productId}".`);
    this.name = new.target.name;
    this.productId = productId;
    Object.setPrototypeOf(this, new.target.prototype);
  }

  toJSON(): { code: string; message: string; productId: string } {
    return {
      code: this.code,
      message: this.message,
      productId: this.productId,
    };
  }
}

export {
  InvalidProductNameError as InvalidProductNameException,
  InvalidProductPriceError as InvalidProductPriceException,
  InvalidProductDescriptionError as InvalidProductDescriptionException,
  InvalidProductInputError as InvalidProductInputException,
  DuplicateProductNameError as DuplicateProductNameException,
  ProductNotFoundError as ProductNotFoundException,
};