import { Module } from '@nestjs/common';
import { ProductController } from './presentation/controllers/product.controller';

@Module({
  controllers: [ProductController],
})
export class AppModule {}