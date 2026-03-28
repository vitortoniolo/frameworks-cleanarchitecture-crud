import { ProductRepository } from '../../domain/repositories/product.repository';

export class ListProductsUseCase {
  constructor(private repo: ProductRepository) {}

  execute() {
    return this.repo.findAll();
  }
}