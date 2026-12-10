import { createServer, type Server } from 'node:http';

import type { Express } from 'express';

import type { ErrorMapperPort } from './application/ports/error-mapper.port';
import type { InputValidatorPort } from './application/ports/input-validator.port';
import type { ProductRepositoryPort } from './application/ports/product-repository.port';
import type { ProductServicePort } from './application/ports/product-service.port';
import { CatalogProductService } from './application/services/catalog-product.service';
import { HttpErrorMapperAdapter } from './infrastructure/http/error-mapper.adapter';
import { InMemoryProductRepository } from './infrastructure/persistence/in-memory-product.repository';
import { InputValidatorAdapter } from './infrastructure/validation/input-validator.adapter';
import { createApp, type AppDependencies } from './app';

export { createApp };
export type { AppDependencies };

export const DEFAULT_PORT = 3000;
export const DEFAULT_HOST = '0.0.0.0';

export interface ServerComposition {
  readonly productRepository: ProductRepositoryPort;
  readonly productService: ProductServicePort;
  readonly inputValidator: InputValidatorPort;
  readonly errorMapper: ErrorMapperPort;
}

export interface ServerOptions {
  readonly port?: number;
  readonly host?: string;
  readonly dependencies?: AppDependencies;
}

export function createApplicationDependencies(): ServerComposition {
  const productRepository = new InMemoryProductRepository();
  const productService = new CatalogProductService(productRepository);
  const inputValidator = new InputValidatorAdapter();
  const errorMapper = new HttpErrorMapperAdapter();

  return {
    productRepository,
    productService,
    inputValidator,
    errorMapper,
  };
}

export function createApplication(
  dependencies: AppDependencies = createApplicationDependencies(),
): Express {
  return createApp(dependencies);
}

export function createHttpServer(application: Express): Server;
export function createHttpServer(dependencies?: AppDependencies): Server;
export function createHttpServer(
  applicationOrDependencies: Express | AppDependencies = createApplicationDependencies(),
): Server {
  const application =
    typeof applicationOrDependencies === 'function'
      ? (applicationOrDependencies as Express)
      : createApp(applicationOrDependencies);

  return createServer(application);
}

export function startServer(options?: ServerOptions): Server;
export function startServer(port?: number, host?: string): Server;
export function startServer(
  optionsOrPort: ServerOptions | number = {},
  host: string = DEFAULT_HOST,
): Server {
  const options: ServerOptions =
    typeof optionsOrPort === 'number'
      ? { port: optionsOrPort, host }
      : optionsOrPort;

  const dependencies =
    options.dependencies ?? createApplicationDependencies();
  const server = createHttpServer(dependencies);
  const port = options.port ?? DEFAULT_PORT;
  const hostname = options.host ?? DEFAULT_HOST;

  server.listen(port, hostname, () => {
    const address = server.address();
    const boundPort =
      typeof address === 'object' && address !== null ? address.port : port;

    console.log(`[server] listening on http://${hostname}:${boundPort}`);
  });

  return server;
}