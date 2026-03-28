import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';

export class UpdateProductUseCase {
  constructor(private repo: ProductRepository) {}

  async execute(id: string, name: string, price: number) {
    const product = new Product(id, name, price);
    await this.repo.update(product);
    return product;
  }
}