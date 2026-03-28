import { Product } from '../../domain/entities/product.entity';
import { ProductRepository } from '../../domain/repositories/product.repository';

export class InMemoryProductRepository implements ProductRepository {
  private products: Product[] = [];

  async create(product: Product) {
    this.products.push(product);
  }

  async findAll() {
    return this.products;
  }

  async findById(id: string) {
    return this.products.find(p => p.id === id) || null;
  }

  async update(product: Product) {
    const index = this.products.findIndex(p => p.id === product.id);
    if (index !== -1) {
      this.products[index] = product;
    }
  }

  async delete(id: string) {
    this.products = this.products.filter(p => p.id !== id);
  }
}