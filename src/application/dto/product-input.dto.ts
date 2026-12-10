export const PRODUCT_INPUT_FIELDS = ['name', 'price', 'description'] as const;

export type ProductInputField = (typeof PRODUCT_INPUT_FIELDS)[number];

/**
 * Contrato de entrada para crear o reemplazar un producto.
 * La validación concreta se realiza en la capa de aplicación antes de construir la entidad.
 */
export interface ProductInput {
  readonly name: string;
  readonly price: number;
  readonly description: string;
}

export type CreateProductInput = ProductInput;
export type ReplaceProductInput = ProductInput;

export interface ProductInputCandidate {
  readonly name?: unknown;
  readonly price?: unknown;
  readonly description?: unknown;
}

export function isProductInputField(value: string): value is ProductInputField {
  return (PRODUCT_INPUT_FIELDS as readonly string[]).includes(value);
}

export function hasAllProductInputFields(
  candidate: ProductInputCandidate,
): candidate is ProductInput {
  return PRODUCT_INPUT_FIELDS.every((field) => candidate[field] !== undefined);
}