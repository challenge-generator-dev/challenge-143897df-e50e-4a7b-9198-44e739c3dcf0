// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { Router, type Request, type Response } from 'express';
import type { ProductService } from '../../application/ports/product-service.port';
import { asyncHandler } from './async-handler';

export interface ProductRouterDependencies {
  productService: ProductService;
}

function sendProductNotFound(res: Response, productId: string): void {
  throw new Error('TODO(reto): sendProductNotFound');
}

export function createProductRouter({
  productService,
}: ProductRouterDependencies): Router {
  const router = Router();

  router.get(
    '/products',
    asyncHandler(async (_req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncHandler(async (req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.post(
    '/products',
    asyncHandler(async (req: Request, res: Response): Promise<void> => {
      throw new Error('TODO(reto): post');
    }),
  );

  return router;
}