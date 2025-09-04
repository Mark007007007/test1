import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { getSuccessRes } from 'src/utils/getSuccessRes';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto) {
    const exists = await this.categoryRepo.findOne({ where: { title: dto.title } });
    if (exists) throw new ConflictException('Category already exists');
    const newEntity = this.categoryRepo.create(dto);
    await this.categoryRepo.save(newEntity);
    return getSuccessRes(newEntity, 201);
  }

  async findAll() {
    const items = await this.categoryRepo.find({
      relations: { products: true },
      order: { createdAt: 'DESC' },
    });
    return getSuccessRes(items);
  }

  async findOne(id: number) {
    const item = await this.categoryRepo.findOne({
      where: { id },
      relations: { products: true },
    });
    if (!item) throw new NotFoundException('Category not found');
    return getSuccessRes(item);
  }
}
