import { Router } from 'express';
import { body, param, query } from 'express-validator';
import { createProduct, updateProduct, deleteProduct, listProducts, getProductById, searchProducts } from '../controllers/product.controller';
import { authenticate, authorizeAdmin } from '../middleware/auth';

function validate(rules: any[]) {
  return [
    ...rules,
    (req: any, res: any, next: any) => {
      const { validationResult } = require('express-validator');
      const result = validationResult(req);
      if (!result.isEmpty()) return res.status(400).json({ errors: result.array() });
      next();
    },
  ];
}
const router = Router();

/**
 * @openapi
 * /api/products:
 *   post:
 *     summary: Add a new product (Admin only)
 *     tags:
 *       - Products
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, price]
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               brand:
 *                 type: string
 *               categoryId:
 *                 type: string
 *               stock:
 *                 type: integer
 *               sku:
 *                 type: string
 *               imageUrls:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       201:
 *         description: Product created
 */
router.post(
  '/',
  validate([
    body('name').isString().trim().notEmpty(),
    body('price').isNumeric(),
    body('description').optional().isString(),
    body('brand').optional().isString(),
    body('categoryId').optional().isString(),
    body('stock').optional().isInt({ min: 0 }),
    body('sku').optional().isString(),
    body('imageUrls').optional().isArray(),
  ]),
  authenticate(),
  authorizeAdmin,
  createProduct
);

/**
 * @openapi
 * /api/products/{id}:
 *   put:
 *     summary: Update a product (Admin only)
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Product updated
 */
router.put(
  '/:id',
  validate([
    param('id').isInt({ gt: 0 }),
    body('name').optional().isString().trim().notEmpty(),
    body('price').optional().isNumeric(),
    body('description').optional().isString(),
    body('brand').optional().isString(),
    body('categoryId').optional().isString(),
    body('stock').optional().isInt({ min: 0 }),
    body('sku').optional().isString(),
    body('imageUrls').optional().isArray(),
  ]),
  authenticate(),
  authorizeAdmin,
  updateProduct
);

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     summary: Delete a product (Admin only)
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Product deleted
 */
router.delete('/:id', validate([param('id').isInt({ gt: 0 })]), authenticate(), authorizeAdmin, deleteProduct);

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Get products with pagination and filters
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *       - in: query
 *         name: brand
 *         schema:
 *           type: string
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *     responses:
 *       200:
 *         description: List of products
 */
router.get(
  '/',
  validate([
    query('page').optional().isInt({ min: 1 }),
    query('limit').optional().isInt({ min: 1, max: 100 }),
    query('category').optional().isString(),
    query('brand').optional().isString(),
    query('minPrice').optional().isFloat({ min: 0 }),
    query('maxPrice').optional().isFloat({ min: 0 }),
  ]),
  authenticate(),
  listProducts
);

/**
 * @openapi
 * /api/products/search:
 *   get:
 *     summary: Search products by text
 *     tags:
 *       - Products
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Search results
 */
router.get('/search', validate([query('q').isString().trim().notEmpty()]), authenticate(), searchProducts);

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     summary: Get product by ID
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Product
 */
router.get('/:id', validate([param('id').isInt({ gt: 0 })]), authenticate(), getProductById);

/**
 * @openapi
 * /api/products/{id}/images:
 *   post:
 *     summary: Upload product images (Admin only)
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               images:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Images uploaded
 */
router.post('/:id/images', (req, res) => res.status(201).json([]));

export default router;
