import { ProductRepository } from '../../domain/repositories/product.repository';

export class GetProductUseCase {
  constructor(private repo: ProductRepository) {}

  execute(id: string) {
    return this.repo.findById(id);
  }
}