import path from 'node:path';
import { Router } from 'express';
import multer from 'multer';
import { fileURLToPath } from 'url'

import { listCategories } from './useCases/categories/listCategories.js';
import { createCategory } from './useCases/categories/createCategory.js';

import { listProducts } from './useCases/products/listProducts.js';
import { createProduct } from './useCases/products/createProduct.js';
import { listProductsByCategory } from './useCases/categories/listProductsByCategory.js';
import { listOrders } from './useCases/orders/listOrders.js';
import { createOrder } from './useCases/orders/createOrder.js';
import { changeOrderStatus } from './useCases/orders/changeOrderStatus.js';
import { cancelOrder } from './useCases/orders/cancelOrder.js';

const router = Router();

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const upload = multer({
  storage: multer.diskStorage({
    destination(req, file, callback) {
      callback(null, path.resolve(__dirname, '..', 'uploads'));
    },
    filename(req, file, callback) {
      callback(null, `${Date.now()}-${file.originalname}`);
    }
  }),
});

// List categories
router.get('/categories', listCategories);

// Create category
router.post('/categories', createCategory);

// List products
router.get('/products', listProducts);

// Create product
router.post('/products', upload.single('image'), createProduct);

// Get products by category
router.get('/categories/:categoryId/products', listProductsByCategory);

// List orders
router.get('/orders', listOrders);

// Create order
router.post('/orders', createOrder);

// Change order status
router.patch('/orders/:orderId', changeOrderStatus);

// Delete/Cancel order
router.delete('/orders/:orderId', cancelOrder);

export default router;
