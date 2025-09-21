import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string | null;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price!: string; // stored as string to preserve decimal precision

  @Column({ type: 'varchar', length: 255, nullable: true })
  brand?: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  sku?: string | null;

  @Column({ type: 'int', default: 0 })
  stock!: number;

  @Column({ type: 'varchar', length: 64, nullable: true })
  categoryId?: string | null;

  @Column({ type: 'simple-json', nullable: true })
  imageUrls?: string[] | null; // array of image URLs

  @Column({ type: 'boolean', default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
