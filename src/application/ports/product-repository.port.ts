import type { Product } from '../../domain/product';

export const PRODUCT_REPOSITORY_PORT = Symbol('PRODUCT_REPOSITORY_PORT');

/**
 * Puerto de persistencia del catálogo.
 * La implementación debe entregar copias defensivas para que un consumidor no
 * pueda modificar el estado almacenado sin pasar por el repositorio.
 */
export interface ProductRepositoryPort {
  findAll(): Promise<Product[]>;

  findById(id: string): Promise<Product | null>;

  findByName(name: string): Promise<Product | null>;

  create(product: Product): Promise<Product>;

  update(product: Product): Promise<Product | null>;

  deleteById(id: string): Promise<boolean>;
}

export type ProductRepository = ProductRepositoryPort;