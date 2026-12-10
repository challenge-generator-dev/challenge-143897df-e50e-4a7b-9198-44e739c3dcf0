// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { ProductInput } from '../../application/dto/product-input.dto';
import type { ProductRepository } from '../../application/ports/product-repository.port';
import { Product } from '../../domain/product';

export interface ProductSeedAttributes {
  id?: string | number;
  name: string;
  price: number;
  description: string;
}

export type ProductSeed = Product | ProductSeedAttributes;

export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();
  private nextNumericId = 1;

  constructor(
    seedOrFirst: readonly ProductSeed[] | ProductSeed = [],
    ...rest: ProductSeed[]
  ) {
    const seeds: readonly ProductSeed[] = Array.isArray(seedOrFirst)
      ? (seedOrFirst as readonly ProductSeed[])
      : [seedOrFirst as ProductSeed, ...rest];

    for (const seed of seeds) {
      this.store(this.normalizeSeed(seed));
    }
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string | number): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async findByName(name: string): Promise<Product | null> {
    throw new Error('TODO(reto): findByName');
  }

  async create(product: Product): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async save(input: ProductInput): Promise<Product> {
    throw new Error('TODO(reto): save');
  }

  async update(product: Product): Promise<Product | null> {
    throw new Error('TODO(reto): update');
  }

  async deleteById(id: string): Promise<boolean> {
    throw new Error('TODO(reto): deleteById');
  }

  private normalizeSeed(seed: ProductSeed): Product {
    throw new Error('TODO(reto): normalizeSeed');
  }

  private store(product: Product): void {
    throw new Error('TODO(reto): store');
  }

  private copy(product: Product): Product {
    throw new Error('TODO(reto): copy');
  }

  private generateId(): string {
    throw new Error('TODO(reto): generateId');
  }

  private trackNumericId(id: string): void {
    throw new Error('TODO(reto): trackNumericId');
  }
}