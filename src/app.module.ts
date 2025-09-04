import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductModule } from './Product/product.module';
import { CategoryModule } from './Category/category.module';
import { Category } from './Category/entities/category.entity';
import { Product } from './Product/entities/product.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: String(process.env.DB_URI),
      synchronize: true,
      autoLoadEntities: true,
      entities: [Category, Product],
    }),
    ProductModule,
    CategoryModule
  ],
})
export class AppModule {}