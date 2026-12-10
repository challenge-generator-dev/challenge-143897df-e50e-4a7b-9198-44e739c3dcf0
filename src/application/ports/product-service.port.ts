import type { ProductInput } from '../dto/product-input.dto';
import type { Product } from '../../domain/product';

export const PRODUCT_SERVICE_PORT = Symbol('PRODUCT_SERVICE_PORT');

/**
 * Casos de uso expuestos por el catálogo.
 * Las operaciones que reciben identificadores lanzan ProductNotFoundError cuando
 * el producto no existe; las entradas inválidas se notifican con ValidationError.
 */
export interface ProductServicePort {
  listProducts(): Promise<Product[]>;

  getProductById(id: string): Promise<Product>;

  createProduct(input: ProductInput): Promise<Product>;

  updateProduct(id: string, input: ProductInput): Promise<Product>;

  deleteProduct(id: string): Promise<void>;
}

export type ProductService = ProductServicePort;
export type CatalogProductServicePort = ProductServicePort;