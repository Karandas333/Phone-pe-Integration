import { Application, Router } from 'express';
import { getProducts } from '../controllers/productController';

export function setProductRoutes(app: Application) {
    const router = Router();
    router.get('/', getProducts);
    app.use('/products', router);
}