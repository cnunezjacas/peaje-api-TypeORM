import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Area } from '../entities/area.entity';
import {
  CreateAreaDto,
  UpdateAreaDto,
  QueryAreaDto,
} from '../dtos/area.dto';
import { PaginatedResult } from '../dtos/cliente.dto';

@Injectable()
export class AreaService {
  constructor(
    @InjectRepository(Area)
    private readonly areaRepository: Repository<Area>,
  ) {}

  async create(createAreaDto: CreateAreaDto): Promise<Area> {
    const existing = await this.areaRepository.findOneBy({
      codigo: createAreaDto.codigo,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un área con el código "${createAreaDto.codigo}"`,
      );
    }
    const area = this.areaRepository.create(createAreaDto);
    return await this.areaRepository.save(area);
  }

  async findAll(query: QueryAreaDto): Promise<PaginatedResult<Area>> {
    const { page = 1, limit = 10, search } = query;
    const skip = (page - 1) * limit;

    const qb = this.areaRepository
      .createQueryBuilder('a')
      .where('a.visible = :visible', { visible: true });

    if (search) {
      qb.andWhere(
        '(LOWER(a.nombre) LIKE LOWER(:search) OR LOWER(a.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await qb
      .skip(skip)
      .take(limit)
      .orderBy('a.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Area> {
    const area = await this.areaRepository.findOneBy({ id });
    if (!area) {
      throw new NotFoundException(`Área con ID "${id}" no encontrada`);
    }
    return area;
  }

  async update(
    id: string,
    updateAreaDto: UpdateAreaDto,
  ): Promise<Area> {
    const area = await this.findOne(id);
    Object.assign(area, updateAreaDto);
    return await this.areaRepository.save(area);
  }

  async remove(id: string): Promise<void> {
    const area = await this.findOne(id);
    area.visible = false;
    await this.areaRepository.save(area);
  }
}
