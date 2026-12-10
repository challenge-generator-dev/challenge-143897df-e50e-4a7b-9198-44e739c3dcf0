import type { ProductInput } from '../../application/dto/product-input.dto';
import type { InputValidatorPort } from '../../application/ports/input-validator.port';
import { ProductValidator } from '../../application/validation/product.validator';

/**
 * Adaptador que conecta el puerto InputValidatorPort con la implementación
 * concreta del núcleo: ProductValidator.
 *
 * El adaptador no contiene reglas de negocio propias. Su única función es
 * enlazar las operaciones del puerto con el validador de aplicación, de modo
 * que el pipeline HTTP dependa del contrato y no de la implementación.
 * Los errores de campo se propagan sin envolver para conservar el detalle.
 */
export class InputValidatorAdapter implements InputValidatorPort {
  private readonly productValidator: ProductValidator;

  readonly validateCreate: InputValidatorPort['validateCreate'];
  readonly validateProductId: InputValidatorPort['validateProductId'];

  constructor(productValidator?: ProductValidator) {
    const candidate = productValidator ?? new ProductValidator();

    if (
      typeof candidate.validateCreate !== 'function' ||
      typeof candidate.validateProductId !== 'function'
    ) {
      throw new TypeError(
        'InputValidatorAdapter requiere un ProductValidator con validateCreate y validateProductId.',
      );
    }

    this.productValidator = candidate;

    // Cableado hacia la pieza dueña: el adaptador no redefine el comportamiento.
    this.validateCreate = (input: unknown): ProductInput =>
      this.productValidator.validateCreate(input);
    this.validateProductId = (id: unknown): number =>
      this.productValidator.validateProductId(id);
  }
}

/**
 * Fábrica usada por el composition root para mantener la construcción del
 * adaptador en un único lugar y tipar el resultado contra el puerto.
 */
export function createInputValidatorAdapter(
  productValidator?: ProductValidator,
): InputValidatorPort {
  return new InputValidatorAdapter(productValidator);
}