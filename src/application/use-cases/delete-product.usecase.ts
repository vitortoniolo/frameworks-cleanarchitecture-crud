import { ProductRepository } from '../../domain/repositories/product.repository';

export class DeleteProductUseCase {
  constructor(private repo: ProductRepository) {}

  execute(id: string) {
    return this.repo.delete(id);
  }
}