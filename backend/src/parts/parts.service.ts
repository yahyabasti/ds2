import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SparePart } from './entities/spare-part.entity';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';

@Injectable()
export class PartsService {
  constructor(
    @InjectRepository(SparePart)
    private readonly partsRepository: Repository<SparePart>,
  ) {}

  async findAll(): Promise<SparePart[]> {
    return this.partsRepository.find();
  }

  async create(createPartDto: CreatePartDto): Promise<SparePart> {
    const existingPart = await this.partsRepository.findOne({
      where: { name: createPartDto.name },
    });

    if (existingPart) {
      throw new ConflictException('Part already exists');
    }

    const part = this.partsRepository.create(createPartDto);
    return this.partsRepository.save(part);
  }

  async update(
    id: number,
    updatePartDto: UpdatePartDto,
  ): Promise<SparePart> {
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    if (!part) {
      throw new NotFoundException('Part not found');
    }

    Object.assign(part, updatePartDto);
    return this.partsRepository.save(part);
  }

  async remove(id: number): Promise<void> {
    const part = await this.partsRepository.findOne({
      where: { id },
    });

    if (!part) {
      throw new NotFoundException('Part not found');
    }

    await this.partsRepository.remove(part);
  }
}