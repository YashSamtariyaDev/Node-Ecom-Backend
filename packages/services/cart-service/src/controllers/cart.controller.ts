import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../ormconfig';
import { CartItem } from '../models/cart-item.entity';

export async function getCart(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const repo = AppDataSource.getRepository(CartItem);
    const items = await repo.find({ where: { userId } });
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function addToCart(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const { productId, quantity, sku } = req.body as { productId: number; quantity: number; sku?: string };
    const repo = AppDataSource.getRepository(CartItem);
    let item = await repo.findOne({ where: { userId, productId } });
    if (item) {
      item.quantity += quantity;
      if (sku) item.sku = sku;
    } else {
      item = repo.create({ userId, productId, quantity, sku });
    }
    const saved = await repo.save(item);
    const items = await repo.find({ where: { userId } });
    res.status(201).json(items);
  } catch (err) {
    next(err);
  }
}

export async function updateQuantity(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const productId = Number(req.params.productId);
    const { quantity } = req.body as { quantity: number };
    const repo = AppDataSource.getRepository(CartItem);
    const item = await repo.findOne({ where: { userId, productId } });
    if (!item) return res.status(404).json({ message: 'Item not in cart' });
    item.quantity = quantity;
    await repo.save(item);
    const items = await repo.find({ where: { userId } });
    res.json(items);
  } catch (err) {
    next(err);
  }
}

export async function removeFromCart(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const productId = Number(req.params.productId);
    const repo = AppDataSource.getRepository(CartItem);
    const item = await repo.findOne({ where: { userId, productId } });
    if (!item) return res.status(404).json({ message: 'Item not in cart' });
    await repo.remove(item);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function clearCart(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.user!.id;
    const repo = AppDataSource.getRepository(CartItem);
    await repo.delete({ userId });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}


