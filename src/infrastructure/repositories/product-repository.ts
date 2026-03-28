import { Product } from '../../domain/entities/product.entity';

export abstract class ProductRepository {
  abstract create(product: Product): Promise<void>;
  abstract findAll(): Promise<Product[]>;
  abstract findById(id: string): Promise<Product | null>;
  abstract update(product: Product): Promise<void>;
  abstract delete(id: string): Promise<void>;
}