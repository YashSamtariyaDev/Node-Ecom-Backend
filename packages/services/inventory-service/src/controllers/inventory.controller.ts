import { Request, Response, NextFunction } from 'express';
import { InventoryItem } from '../models/inventory.entity';
import { AppDataSource } from '../ormconfig';

const inventoryRepo = AppDataSource.getRepository(InventoryItem);

export async function upsertStock(req: Request, res: Response, next: NextFunction) {
  try {
    const { sku } = req.params as { sku: string };
    const { totalStock } = req.body as { totalStock: number };
    let item = await inventoryRepo.findOne({ where: { sku } });
    if (!item) {
      item = inventoryRepo.create({ sku, totalStock, reservedStock: 0 });
    } else {
      item.totalStock = totalStock;
    }
    const saved = await inventoryRepo.save(item);
    res.status(200).json(saved);
  } catch (err) {
    next(err);
  }
}

export async function getStock(req: Request, res: Response, next: NextFunction) {
  try {
    const { sku } = req.params as { sku: string };
    const item = await inventoryRepo.findOne({ where: { sku } });
    if (!item) return res.status(404).json({ message: 'SKU not found' });
    const available = Math.max(0, item.totalStock - item.reservedStock);
    res.json({ sku: item.sku, totalStock: item.totalStock, reservedStock: item.reservedStock, available });
  } catch (err) {
    next(err);
  }
}

export async function reserveStock(req: Request, res: Response, next: NextFunction) {
  try {
    const { sku } = req.params as { sku: string };
    const { quantity } = req.body as { quantity: number };
    const item = await inventoryRepo.findOne({ where: { sku } });
    if (!item) return res.status(404).json({ message: 'SKU not found' });
    const available = item.totalStock - item.reservedStock;
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity must be positive' });
    if (available < quantity) return res.status(409).json({ message: 'Insufficient stock', available });
    item.reservedStock += quantity;
    const saved = await inventoryRepo.save(item);
    res.status(200).json({ sku: saved.sku, reservedStock: saved.reservedStock });
  } catch (err) {
    next(err);
  }
}

export async function releaseStock(req: Request, res: Response, next: NextFunction) {
  try {
    const { sku } = req.params as { sku: string };
    const { quantity } = req.body as { quantity: number };
    const item = await inventoryRepo.findOne({ where: { sku } });
    if (!item) return res.status(404).json({ message: 'SKU not found' });
    if (quantity <= 0) return res.status(400).json({ message: 'Quantity must be positive' });
    item.reservedStock = Math.max(0, item.reservedStock - quantity);
    const saved = await inventoryRepo.save(item);
    res.status(200).json({ sku: saved.sku, reservedStock: saved.reservedStock });
  } catch (err) {
    next(err);
  }
}


