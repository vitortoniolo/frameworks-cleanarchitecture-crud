// src/presentation/controllers/product.controller.ts
import {
  Controller, Get, Post, Body, Param, Put, Delete
} from '@nestjs/common';

import { InMemoryProductRepository } from '../../infrastructure/repositories/inmemory-product.repository';
import { CreateProductUseCase } from '../../application/use-cases/create-product.usecase';
import { ListProductsUseCase } from '../../application/use-cases/list-products.usecase';
import { GetProductUseCase } from '../../application/use-cases/get-product.usecase';
import { UpdateProductUseCase } from '../../application/use-cases/update-product.usecase';
import { DeleteProductUseCase } from '../../application/use-cases/delete-product.usecase';

const repo = new InMemoryProductRepository();

@Controller('products')
export class ProductController {
  @Post()
  async create(@Body() body: { name: string; price: number }) {
    const useCase = new CreateProductUseCase(repo);
    return useCase.execute(body.name, body.price);
  }

  @Get()
  async findAll() {
    const useCase = new ListProductsUseCase(repo);
    return useCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const useCase = new GetProductUseCase(repo);
    return useCase.execute(id);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() body: { name: string; price: number },
  ) {
    const useCase = new UpdateProductUseCase(repo);
    return useCase.execute(id, body.name, body.price);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const useCase = new DeleteProductUseCase(repo);
    return useCase.execute(id);
  }
}