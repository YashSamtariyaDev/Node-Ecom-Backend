import { Request, Response, NextFunction } from 'express';
import { AppDataSource } from '../ormconfig';
import { Product } from '../models/product.entity';

const productRepo = AppDataSource.getRepository(Product);

export async function createProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const product = productRepo.create(req.body);
    const saved = await productRepo.save(product);
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
}

export async function updateProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const existing = await productRepo.findOneBy({ id });
    if (!existing) return res.status(404).json({ message: 'Product not found' });
    productRepo.merge(existing, req.body);
    const saved = await productRepo.save(existing);
    res.json(saved);
  } catch (err) {
    next(err);
  }
}

export async function deleteProduct(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const existing = await productRepo.findOneBy({ id });
    if (!existing) return res.status(404).json({ message: 'Product not found' });
    await productRepo.remove(existing);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}

export async function getProductById(req: Request, res: Response, next: NextFunction) {
  try {
    const id = Number(req.params.id);
    const product = await productRepo.findOneBy({ id });
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    next(err);
  }
}

export async function listProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const qb = productRepo.createQueryBuilder('p').where('1=1');
    if (req.query.category) qb.andWhere('p.categoryId = :categoryId', { categoryId: String(req.query.category) });
    if (req.query.brand) qb.andWhere('p.brand = :brand', { brand: String(req.query.brand) });
    if (req.query.minPrice) qb.andWhere('CAST(p.price AS DECIMAL(10,2)) >= :minPrice', { minPrice: Number(req.query.minPrice) });
    if (req.query.maxPrice) qb.andWhere('CAST(p.price AS DECIMAL(10,2)) <= :maxPrice', { maxPrice: Number(req.query.maxPrice) });

    const [items, total] = await qb.skip(skip).take(limit).orderBy('p.createdAt', 'DESC').getManyAndCount();
    res.json({ items, page, limit, total });
  } catch (err) {
    next(err);
  }
}

export async function searchProducts(req: Request, res: Response, next: NextFunction) {
  try {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json([]);
    const items = await productRepo
      .createQueryBuilder('p')
      .where('p.name LIKE :q OR p.description LIKE :q OR p.brand LIKE :q', { q: `%${q}%` })
      .orderBy('p.createdAt', 'DESC')
      .limit(50)
      .getMany();
    res.json(items);
  } catch (err) {
    next(err);
  }
}
