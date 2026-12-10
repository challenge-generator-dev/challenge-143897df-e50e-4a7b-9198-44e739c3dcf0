import { Product } from '../../domain/product';
import {
  DuplicateProductNameError,
  ProductNotFoundError,
} from '../../domain/errors/product-input-exceptions';
import type { ProductInput as ProductInputDTO } from '../dto/product-input.dto';
import type { ProductRepositoryPort } from '../ports/product-repository.port';
import type { ProductServicePort } from '../ports/product-service.port';

export class CatalogProductService implements ProductServicePort {
  constructor(private readonly productRepository: ProductRepositoryPort) {}

  async listProducts(): Promise<Product[]> {
    return this.productRepository.findAll();
  }

  async getProductById(id: string): Promise<Product> {
    const product = await this.productRepository.findById(id);

    if (product === null) {
      throw new ProductNotFoundError(id);
    }

    return product;
  }

  async createProduct(input: ProductInputDTO): Promise<Product> {
    const product = Product.create({
      name: input.name,
      price: input.price,
      description: input.description,
    });

    await this.ensureNameIsAvailable(product.name);

    return this.productRepository.create(product);
  }

  async updateProduct(id: string, input: ProductInputDTO): Promise<Product> {
    const currentProduct = await this.getProductById(id);
    const replacement = currentProduct.replaceDetails({
      id: currentProduct.id,
      name: input.name,
      price: input.price,
      description: input.description,
    });

    await this.ensureNameIsAvailable(replacement.name, currentProduct.id);

    const updatedProduct = await this.productRepository.update(replacement);

    if (updatedProduct === null) {
      throw new ProductNotFoundError(id);
    }

    return updatedProduct;
  }

  async deleteProduct(id: string): Promise<void> {
    const wasDeleted = await this.productRepository.deleteById(id);

    if (!wasDeleted) {
      throw new ProductNotFoundError(id);
    }
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedProductId?: string,
  ): Promise<void> {
    const products = await this.productRepository.findAll();
    const duplicatedProduct = products.find(
      (product) =>
        product.id !== excludedProductId && product.hasSameNameAs(name),
    );

    if (duplicatedProduct !== undefined) {
      throw new DuplicateProductNameError(name);
    }
  }
}

export default CatalogProductService;