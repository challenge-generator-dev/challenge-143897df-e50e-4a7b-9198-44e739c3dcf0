import express, { type Express, type RequestHandler } from 'express';

import type { ErrorMapperPort } from './application/ports/error-mapper.port';
import type { InputValidatorPort } from './application/ports/input-validator.port';
import type { ProductRepositoryPort } from './application/ports/product-repository.port';
import type { ProductServicePort } from './application/ports/product-service.port';
import { CatalogProductService } from './application/services/catalog-product.service';
import { HttpErrorMapperAdapter } from './infrastructure/http/error-mapper.adapter';
import { createErrorHandlerMiddleware } from './infrastructure/http/error-handler.middleware';
import {
  notFoundHandler,
  type NotFoundHandlerOptions,
} from './infrastructure/http/not-found.handler';
import { createProductMaintenanceRouter } from './infrastructure/http/product-maintenance.router';
import { createProductValidationMiddleware } from './infrastructure/http/product-validation.middleware';
import { createProductRouter } from './infrastructure/http/product.router';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';
import { InputValidatorAdapter } from './infrastructure/validation/input-validator.adapter';

export interface AppDependencies {
  readonly productService?: ProductServicePort;
  readonly productRepository?: ProductRepositoryPort;
  readonly inputValidator?: InputValidatorPort;
  readonly errorMapper?: ErrorMapperPort;
}

type NotFoundHandlerFactory = (options?: NotFoundHandlerOptions) => RequestHandler;

function isProductServicePort(
  value: AppDependencies | ProductServicePort,
): value is ProductServicePort {
  const candidate = value as Partial<ProductServicePort>;

  return (
    typeof candidate.listProducts === 'function' &&
    typeof candidate.getProductById === 'function' &&
    typeof candidate.createProduct === 'function' &&
    typeof candidate.updateProduct === 'function' &&
    typeof candidate.deleteProduct === 'function'
  );
}

function resolveProductService(dependencies: AppDependencies): ProductServicePort {
  if (dependencies.productService) {
    return dependencies.productService;
  }

  const productRepository =
    dependencies.productRepository ?? new InMemoryProductRepository();

  return new CatalogProductService(productRepository);
}

function lazyRequestHandler(factory: () => RequestHandler): RequestHandler {
  let resolved: RequestHandler | undefined;

  return (request, response, next) => {
    let handler: RequestHandler;

    try {
      handler = resolved ?? factory();
    } catch (error) {
      next(error);
      return;
    }

    if (typeof handler !== 'function') {
      next(new Error('The middleware factory did not return a request handler.'));
      return;
    }

    resolved = handler;
    handler(request, response, next);
  };
}

function resolveNotFoundHandler(): RequestHandler {
  const candidate = notFoundHandler as unknown as
    | RequestHandler
    | NotFoundHandlerFactory;

  if (candidate.length <= 1) {
    return (candidate as NotFoundHandlerFactory)({});
  }

  return candidate as RequestHandler;
}

export function createApp(dependencies?: AppDependencies): Express;
export function createApp(
  productService: ProductServicePort,
  inputValidator?: InputValidatorPort,
  errorMapper?: ErrorMapperPort,
): Express;
export function createApp(
  dependenciesOrProductService: AppDependencies | ProductServicePort = {},
  inputValidator?: InputValidatorPort,
  errorMapper?: ErrorMapperPort,
): Express {
  const dependencies: AppDependencies = isProductServicePort(
    dependenciesOrProductService,
  )
    ? {
        productService: dependenciesOrProductService,
        inputValidator,
        errorMapper,
      }
    : dependenciesOrProductService;

  const productService = resolveProductService(dependencies);
  const resolvedInputValidator =
    dependencies.inputValidator ?? new InputValidatorAdapter();
  const resolvedErrorMapper =
    dependencies.errorMapper ?? new HttpErrorMapperAdapter();

  const app = express();

  app.disable('x-powered-by');
  app.use(express.json({ limit: '1mb' }));

  app.get('/health', (_request, response) => {
    response.status(200).json({ data: { status: 'ok' } });
  });

  // Las rutas de lectura/creación y los adaptadores de validación se construyen
  // de forma perezosa para que el arranque no dependa de las piezas de práctica.
  const validateBody = lazyRequestHandler(() =>
    createProductValidationMiddleware({
      validator: resolvedInputValidator,
      source: 'body',
    }),
  );
  const validateParams = lazyRequestHandler(() =>
    createProductValidationMiddleware({
      validator: resolvedInputValidator,
      source: 'params',
    }),
  );

  const productRouter = lazyRequestHandler(() =>
    createProductRouter({ productService }),
  );
  const maintenanceRouter = createProductMaintenanceRouter({
    productService,
    validateBody,
    validateParams,
  });

  app.use(productRouter);
  app.use(maintenanceRouter);

  // El 404 se registra después de las rutas y el manejador de errores al final,
  // de modo que tanto los fallos de Express como los del dominio usen el mismo contrato.
  app.use(resolveNotFoundHandler());
  app.use(createErrorHandlerMiddleware({ errorMapper: resolvedErrorMapper }));

  return app;
}

export default createApp;