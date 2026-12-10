import { randomUUID } from 'node:crypto';

import {
  InvalidProductDescriptionError,
  InvalidProductNameError,
  InvalidProductPriceError,
} from './errors/product-input-exceptions';

export const PRODUCT_NAME_MAX_LENGTH = 120;
export const PRODUCT_DESCRIPTION_MAX_LENGTH = 1000;

export interface ProductAttributes {
  id?: string;
  name: string;
  price: number;
  description: string;
}

export interface ProductSnapshot {
  id: string;
  name: string;
  price: number;
  description: string;
}

export function normalizeProductName(value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductNameError(
      'El nombre del producto es obligatorio.',
      'El nombre es obligatorio.',
    );
  }

  const normalized = value.trim().replace(/\s+/g, ' ');

  if (normalized.length > PRODUCT_NAME_MAX_LENGTH) {
    throw new InvalidProductNameError(
      `El nombre no puede superar los ${PRODUCT_NAME_MAX_LENGTH} caracteres.`,
      `El máximo permitido es ${PRODUCT_NAME_MAX_LENGTH} caracteres.`,
    );
  }

  return normalized;
}

export function productNameComparisonKey(value: string): string {
  return normalizeProductName(value).toLocaleLowerCase('es-ES');
}

export function normalizeProductPrice(value: number): number {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new InvalidProductPriceError(
      'El precio del producto es obligatorio y debe ser numérico.',
      'Indica un precio numérico.',
    );
  }

  if (!Number.isFinite(value)) {
    throw new InvalidProductPriceError(
      'El precio debe ser un número finito.',
      'No se admiten valores infinitos.',
    );
  }

  if (value < 0) {
    throw new InvalidProductPriceError(
      'El precio no puede ser negativo.',
      'El precio debe ser mayor o igual que cero.',
    );
  }

  const cents = value * 100;
  if (!Number.isFinite(cents) || Math.abs(cents - Math.round(cents)) > 1e-8) {
    throw new InvalidProductPriceError(
      'El precio no puede tener más de dos decimales.',
      'Usa como máximo dos decimales.',
    );
  }

  return Math.round(cents) / 100;
}

export function normalizeProductDescription(value: string): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new InvalidProductDescriptionError(
      'La descripción del producto es obligatoria.',
      'La descripción es obligatoria.',
    );
  }

  const normalized = value.trim();

  if (normalized.length > PRODUCT_DESCRIPTION_MAX_LENGTH) {
    throw new InvalidProductDescriptionError(
      `La descripción no puede superar los ${PRODUCT_DESCRIPTION_MAX_LENGTH} caracteres.`,
      `El máximo permitido es ${PRODUCT_DESCRIPTION_MAX_LENGTH} caracteres.`,
    );
  }

  return normalized;
}

export class Product {
  private constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly price: number,
    public readonly description: string,
  ) {}

  static create(attributes: ProductAttributes): Product {
    const id = attributes.id?.trim() || randomUUID();

    return new Product(
      id,
      normalizeProductName(attributes.name),
      normalizeProductPrice(attributes.price),
      normalizeProductDescription(attributes.description),
    );
  }

  static restore(snapshot: ProductSnapshot): Product {
    if (!snapshot || typeof snapshot.id !== 'string' || snapshot.id.trim().length === 0) {
      throw new TypeError('No se puede reconstruir un producto sin identificador.');
    }

    return new Product(
      snapshot.id,
      normalizeProductName(snapshot.name),
      normalizeProductPrice(snapshot.price),
      normalizeProductDescription(snapshot.description),
    );
  }

  replaceDetails(attributes: ProductAttributes): Product {
    return Product.create({
      ...attributes,
      id: this.id,
    });
  }

  hasSameNameAs(otherName: string): boolean {
    return productNameComparisonKey(this.name) === productNameComparisonKey(otherName);
  }

  toPrimitives(): ProductSnapshot {
    return {
      id: this.id,
      name: this.name,
      price: this.price,
      description: this.description,
    };
  }

  toJSON(): ProductSnapshot {
    return this.toPrimitives();
  }
}

export { ProductNotFoundError } from './errors/product-input-exceptions';