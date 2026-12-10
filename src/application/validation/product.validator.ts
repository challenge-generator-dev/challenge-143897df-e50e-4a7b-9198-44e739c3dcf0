// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ProductInput } from '../dto/product-input.dto';
import { ValidationError } from '../../domain/errors/validation-error';

export class ProductValidator {
  validateCreate(input: unknown): ProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateProductId(id: unknown): number {
    throw new Error('TODO(reto): validateProductId');
  }

  private readName(
    value: unknown,
    fields: Record<string, string>,
  ): string | undefined {
    throw new Error('TODO(reto): readName');
  }

  private readPrice(
    value: unknown,
    fields: Record<string, string>,
  ): number | undefined {
    throw new Error('TODO(reto): readPrice');
  }

  private readDescription(
    value: unknown,
    fields: Record<string, string>,
  ): string | undefined {
    throw new Error('TODO(reto): readDescription');
  }
}