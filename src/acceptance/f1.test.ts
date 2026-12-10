import express, {
  type Express,
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import request from 'supertest';
import type { ProductService } from '../application/ports/product-service.port';
import { Product } from '../domain/product';
import { createProductRouter } from '../infrastructure/http/product.router';
import { InMemoryProductRepository } from '../infrastructure/persistence/in-memory-product.repository';

function createProductServiceDouble(
  overrides: Partial<ProductService> = {},
): ProductService {
  const unsupported = async (): Promise<never> => {
    throw new Error('Operación no configurada en el doble de ProductService.');
  };

  return {
    listProducts: unsupported,
    getProductById: unsupported,
    createProduct: unsupported,
    updateProduct: unsupported,
    deleteProduct: unsupported,
    ...overrides,
  };
}

function buildApp(productService: ProductService): Express {
  const app = express();
  app.use(express.json());
  app.use(createProductRouter({ productService }));
  app.use(
    (
      error: unknown,
      _req: Request,
      res: Response,
      _next: NextFunction,
    ): void => {
      const message =
        error instanceof Error ? error.message : 'Error desconocido';
      res.setHeader('X-Error-Handled', 'true');
      res.status(500).json({
        error: {
          code: 'TEST_ERROR',
          message,
        },
      });
    },
  );
  return app;
}

function createSeedProducts(): Product[] {
  return [
    Product.restore({
      id: '1',
      name: 'Teclado',
      price: 120.5,
      description: 'Teclado mecánico',
    }),
    Product.restore({
      id: '2',
      name: 'Monitor',
      price: 950,
      description: 'Monitor de 27 pulgadas',
    }),
    Product.restore({
      id: '3',
      name: 'Mouse',
      price: 45.25,
      description: 'Mouse inalámbrico',
    }),
  ];
}

describe('Product router', () => {
  it('List products returns the catalog', async () => {
    const products = createSeedProducts().slice(0, 2);
    const productService = createProductServiceDouble({
      listProducts: jest.fn(async () => products),
    });

    const response = await request(buildApp(productService)).get('/products');

    expect(response.status).toBe(200);
    expect(response.body.data).toHaveLength(2);
    expect(
      response.body.data.map((product: { id: string }) => product.id),
    ).toEqual(['1', '2']);
  });

  it('Get product by id returns the product', async () => {
    const product = Product.restore({
      id: '7',
      name: 'Audífonos',
      price: 80,
      description: 'Audífonos con cancelación de ruido',
    });
    const getProductById = jest.fn(async (id: string) => {
      expect(id).toBe('7');
      return product;
    });
    const productService = createProductServiceDouble({ getProductById });

    const response = await request(buildApp(productService)).get(
      '/products/7',
    );

    expect(response.status).toBe(200);
    expect(response.body.data).toMatchObject({
      id: '7',
      name: 'Audífonos',
      price: 80,
    });
    expect(getProductById).toHaveBeenCalledWith('7');
  });

  it('Get unknown product returns 404', async () => {
    const productService = createProductServiceDouble({
      getProductById: jest.fn(async () => null as unknown as Product),
    });

    const response = await request(buildApp(productService)).get(
      '/products/999',
    );

    expect(response.status).toBe(404);
    expect(response.body.error.code).toBe('PRODUCT_NOT_FOUND');
    expect(response.headers['x-error-handled']).toBeUndefined();
  });

  it('Create product returns 201', async () => {
    const input = {
      name: 'Mouse inalámbrico',
      price: 25.5,
      description: 'Mouse Bluetooth',
    };
    const created = Product.restore({ id: '7', ...input });
    const createProduct = jest.fn(async () => created);
    const productService = createProductServiceDouble({ createProduct });

    const response = await request(buildApp(productService))
      .post('/products')
      .send(input);

    expect(response.status).toBe(201);
    expect(response.body.data).toMatchObject({
      id: '7',
      name: input.name,
      price: input.price,
    });
    expect(createProduct).toHaveBeenCalledWith(input);
  });

  it('Service failure is forwarded to the error handler', async () => {
    const productService = createProductServiceDouble({
      listProducts: jest.fn(async () => {
        throw new Error('fallo del servicio');
      }),
    });

    const response = await request(buildApp(productService)).get('/products');

    expect(response.status).toBe(500);
    expect(response.headers['x-error-handled']).toBe('true');
    expect(response.body.error.message).toBe('fallo del servicio');
  });
});

describe('InMemoryProductRepository', () => {
  it('Find all returns the seeded catalog', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    const products = await repository.findAll();

    expect(products).toHaveLength(3);
    expect(products.map((product) => product.id)).toEqual(['1', '2', '3']);
  });

  it('Find by id returns the matching product', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    const product = await repository.findById('2');

    expect(product).not.toBeNull();
    expect(product?.toPrimitives()).toMatchObject({
      id: '2',
      name: 'Monitor',
    });
  });

  it('Find by id returns null for an unknown id', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());

    await expect(repository.findById(999)).resolves.toBeNull();
  });

  it('Save assigns an id and persists the product', async () => {
    const repository = new InMemoryProductRepository(createSeedProducts());
    const input = {
      name: 'Webcam',
      price: 60,
      description: 'Webcam Full HD',
    };

    const saved = await repository.save(input);
    const found = await repository.findById(saved.id);

    expect(saved.id).toMatch(/^\d+$/);
    expect(found).not.toBeNull();
    expect(found?.toPrimitives()).toEqual(saved.toPrimitives());
  });
});