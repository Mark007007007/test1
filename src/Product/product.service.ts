import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { getSuccessRes } from 'src/utils/getSuccessRes';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private readonly productrepo: Repository<Product>,
  ) {}

  async create(dto: CreateProductDto) {
    const exists = await this.productrepo.findOne({ where: { name: dto.name } });
    if (exists) throw new ConflictException('Product already exists');
    const newEntity = this.productrepo.create(dto);
    await this.productrepo.save(newEntity);
    return getSuccessRes(newEntity, 201);
  }

  async findAll() {
    const items = await this.productrepo.find({
      relations: { products: true },
      order: { createdAt: 'DESC' },
    });
    return getSuccessRes(items);
  }

  async findOne(id: number) {
    const item = await this.productrepo.findOne({
      where: { id },
      relations: { products: true },
    });
    if (!item) throw new NotFoundException('Product not found');
    return getSuccessRes(item);
  }
}
