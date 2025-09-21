import { Router } from 'express';
import { body, param } from 'express-validator';
import { addToCart, getCart, updateQuantity, removeFromCart, clearCart } from '../controllers/cart.controller';
import { authenticate } from '../middleware/auth';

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
 * /api/cart:
 *   get:
 *     summary: Get current user's cart
 *     tags:
 *       - Cart
 *     responses:
 *       200:
 *         description: Cart items
 */
router.get('/', authenticate(), getCart);
/**
 * @openapi
 * /api/cart:
 *   post:
 *     summary: Add product to cart
 *     tags:
 *       - Cart
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [productId, quantity]
 *             properties:
 *               productId:
 *                 type: integer
 *               quantity:
 *                 type: integer
 *               sku:
 *                 type: string
 *     responses:
 *       201:
 *         description: Updated cart
 */
router.post('/', authenticate(), validate([body('productId').isInt({ min: 1 }), body('sku').optional().isString(), body('quantity').isInt({ min: 1 })]), addToCart);
/**
 * @openapi
 * /api/cart/{productId}:
 *   put:
 *     summary: Update quantity of an item in cart
 *     tags:
 *       - Cart
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               quantity:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Updated cart
 */
router.put('/:productId', authenticate(), validate([param('productId').isInt({ min: 1 }), body('quantity').isInt({ min: 1 })]), updateQuantity);
/**
 * @openapi
 * /api/cart/{productId}:
 *   delete:
 *     summary: Remove an item from cart
 *     tags:
 *       - Cart
 *     parameters:
 *       - in: path
 *         name: productId
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Removed
 */
router.delete('/:productId', authenticate(), validate([param('productId').isInt({ min: 1 })]), removeFromCart);
/**
 * @openapi
 * /api/cart:
 *   delete:
 *     summary: Clear the cart
 *     tags:
 *       - Cart
 *     responses:
 *       204:
 *         description: Cleared
 */
router.delete('/', authenticate(), clearCart);

export default router;


