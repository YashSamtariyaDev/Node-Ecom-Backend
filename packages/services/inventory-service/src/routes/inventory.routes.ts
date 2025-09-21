import { Router } from 'express';
import { body, param } from 'express-validator';
import { upsertStock, getStock, reserveStock, releaseStock } from '../controllers/inventory.controller';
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
 * /api/inventory/{sku}/stock:
 *   put:
 *     summary: Create or update total stock for a SKU (Admin)
 *     tags:
 *       - Inventory
 *     parameters:
 *       - in: path
 *         name: sku
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               totalStock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Stock upserted
 */

router.put(
  '/:sku/stock',
  validate([param('sku').isString().trim().notEmpty(), body('totalStock').isInt({ min: 0 })]),
  authenticate(['admin']),
  authorizeAdmin,
  upsertStock
);

/**
 * @openapi
 * /api/inventory/{sku}:
 *   get:
 *     summary: Get stock details for a SKU
 *     tags:
 *       - Inventory
 *     parameters:
 *       - in: path
 *         name: sku
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Stock details
 */
router.get('/:sku', validate([param('sku').isString().trim().notEmpty()]), authenticate(), getStock);

router.post(
  '/:sku/reserve',
  validate([param('sku').isString().trim().notEmpty(), body('quantity').isInt({ min: 1 })]),
  authenticate(),
  reserveStock
);

router.post(
  '/:sku/release',
  validate([param('sku').isString().trim().notEmpty(), body('quantity').isInt({ min: 1 })]),
  authenticate(),
  releaseStock
);

export default router;


