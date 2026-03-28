import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';
import { randomUUID } from 'crypto';

export class CreateProductUseCase {
  constructor(private repo: ProductRepository) {}

  async execute(name: string, price: number) {
    const product = new Product(randomUUID(), name, price);
    await this.repo.create(product);
    return product;
  }
}