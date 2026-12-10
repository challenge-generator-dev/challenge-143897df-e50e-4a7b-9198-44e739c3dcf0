import { Router } from 'express';
import type { Request, RequestHandler } from 'express';
import type { ProductInput } from '../../application/dto/product-input.dto';
import type { ProductServicePort } from '../../application/ports/product-service.port';
import { asyncHandler } from './async-handler';

export interface ProductMaintenanceRouterOptions {
  readonly validateBody?: RequestHandler;
  readonly validateParams?: RequestHandler;
}

export interface ProductMaintenanceRouterDependencies
  extends ProductMaintenanceRouterOptions {
  readonly productService: ProductServicePort;
  readonly [key: string]: unknown;
}

interface ResolvedMaintenanceDependencies {
  readonly productService: ProductServicePort;
  readonly bodyValidation?: RequestHandler;
  readonly paramsValidation?: RequestHandler;
}

type RequestWithValidatedValues = Request & {
  validated?: unknown;
  validatedInput?: unknown;
  validatedBody?: unknown;
  validatedParams?: unknown;
  validatedId?: unknown;
  sanitizedInput?: unknown;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object';
}

function isProductServicePort(value: unknown): value is ProductServicePort {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.listProducts === 'function' &&
    typeof value.getProductById === 'function' &&
    typeof value.createProduct === 'function' &&
    typeof value.updateProduct === 'function' &&
    typeof value.deleteProduct === 'function'
  );
}

function isProductInput(value: unknown): value is ProductInput {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.name === 'string' &&
    typeof value.price === 'number' &&
    typeof value.description === 'string'
  );
}

function copyProductInput(input: ProductInput): ProductInput {
  return {
    name: input.name,
    price: input.price,
    description: input.description,
  };
}

function findMiddleware(
  dependencies: ProductMaintenanceRouterDependencies,
  names: readonly string[],
): RequestHandler | undefined {
  for (const name of names) {
    const candidate: unknown = dependencies[name];
    if (typeof candidate === 'function') {
      return candidate as RequestHandler;
    }
  }

  return undefined;
}

function resolveDependencies(
  dependencies: ProductMaintenanceRouterDependencies | ProductServicePort,
  extra?: RequestHandler | ProductMaintenanceRouterOptions,
): ResolvedMaintenanceDependencies {
  const extraMiddleware = typeof extra === 'function' ? extra : undefined;
  const extraOptions =
    extra !== undefined && typeof extra === 'object' ? extra : undefined;

  if (isProductServicePort(dependencies)) {
    return {
      productService: dependencies,
      bodyValidation: extraMiddleware,
      paramsValidation: extraMiddleware,
    };
  }

  return {
    productService: dependencies.productService,
    bodyValidation:
      extraMiddleware ??
      extraOptions?.validateBody ??
      findMiddleware(dependencies, [
        'validateBody',
        'validateProductBody',
        'bodyValidation',
        'validationMiddleware',
      ]),
    paramsValidation:
      extraMiddleware ??
      extraOptions?.validateParams ??
      findMiddleware(dependencies, [
        'validateParams',
        'validateProductParams',
        'paramsValidation',
        'validationMiddleware',
      ]),
  };
}

function resolveProductInput(request: Request): ProductInput {
  const validatedRequest = request as RequestWithValidatedValues;
  const candidates: unknown[] = [
    validatedRequest.validatedBody,
    validatedRequest.validatedInput,
    validatedRequest.sanitizedInput,
    validatedRequest.validated,
    request.body,
  ];

  for (const candidate of candidates) {
    if (isProductInput(candidate)) {
      return copyProductInput(candidate);
    }
  }

  return request.body as ProductInput;
}

function readIdentifier(value: unknown): string | undefined {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }

  if (typeof value === 'number' && Number.isFinite(value)) {
    return String(value);
  }

  if (!isRecord(value)) {
    return undefined;
  }

  for (const key of ['id', 'productId', 'validatedId']) {
    const nested = value[key];
    if (typeof nested === 'string' && nested.trim().length > 0) {
      return nested;
    }
    if (typeof nested === 'number' && Number.isFinite(nested)) {
      return String(nested);
    }
  }

  return undefined;
}

function resolveProductId(request: Request): string {
  const validatedRequest = request as RequestWithValidatedValues;
  const candidates: unknown[] = [
    validatedRequest.validatedId,
    validatedRequest.validatedParams,
    request.params.id,
  ];

  for (const candidate of candidates) {
    const identifier = readIdentifier(candidate);
    if (identifier !== undefined) {
      return identifier;
    }
  }

  return request.params.id;
}

export function createProductMaintenanceRouter(
  dependencies: ProductMaintenanceRouterDependencies | ProductServicePort,
  extra?: RequestHandler | ProductMaintenanceRouterOptions,
): Router {
  const resolved = resolveDependencies(dependencies, extra);
  const router = Router();

  const updateHandlers: RequestHandler[] = [];
  if (resolved.paramsValidation) {
    updateHandlers.push(resolved.paramsValidation);
  }
  if (resolved.bodyValidation) {
    updateHandlers.push(resolved.bodyValidation);
  }

  router.put(
    '/products/:id',
    ...updateHandlers,
    asyncHandler(async (request, response) => {
      const product = await resolved.productService.updateProduct(
        resolveProductId(request),
        resolveProductInput(request),
      );

      response.status(200).json({ data: product });
    }),
  );

  const deleteHandlers: RequestHandler[] = [];
  if (resolved.paramsValidation) {
    deleteHandlers.push(resolved.paramsValidation);
  }

  router.delete(
    '/products/:id',
    ...deleteHandlers,
    asyncHandler(async (request, response) => {
      await resolved.productService.deleteProduct(resolveProductId(request));
      response.status(204).send();
    }),
  );

  return router;
}

export const createMaintenanceProductRouter = createProductMaintenanceRouter;
export default createProductMaintenanceRouter;