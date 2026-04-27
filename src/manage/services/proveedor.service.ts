import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Proveedor } from '../entities/proveedor.entity';
import {
  CreateProveedorDto,
  UpdateProveedorDto,
  QueryProveedorDto,
} from '../dtos/proveedor.dto';
import { PaginatedResult } from '../dtos/cliente.dto';

@Injectable()
export class ProveedorService {
  constructor(
    @InjectRepository(Proveedor)
    private readonly proveedorRepository: Repository<Proveedor>,
  ) {}

  async create(createProveedorDto: CreateProveedorDto): Promise<Proveedor> {
    const existing = await this.proveedorRepository.findOneBy({
      codigo: createProveedorDto.codigo,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un proveedor con el código "${createProveedorDto.codigo}"`,
      );
    }
    const proveedor = this.proveedorRepository.create(createProveedorDto);
    return await this.proveedorRepository.save(proveedor);
  }

  async findAll(query: QueryProveedorDto): Promise<PaginatedResult<Proveedor>> {
    const { page = 1, limit = 10, search } = query;
    const skip = (page - 1) * limit;

    const qb = this.proveedorRepository
      .createQueryBuilder('p')
      .where('p.visible = :visible', { visible: true });

    if (search) {
      qb.andWhere(
        '(LOWER(p.nombre) LIKE LOWER(:search) OR LOWER(p.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await qb
      .skip(skip)
      .take(limit)
      .orderBy('p.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Proveedor> {
    const proveedor = await this.proveedorRepository.findOneBy({ id });
    if (!proveedor) {
      throw new NotFoundException(`Proveedor con ID "${id}" no encontrado`);
    }
    return proveedor;
  }

  async update(
    id: string,
    updateProveedorDto: UpdateProveedorDto,
  ): Promise<Proveedor> {
    const proveedor = await this.findOne(id);
    Object.assign(proveedor, updateProveedorDto);
    return await this.proveedorRepository.save(proveedor);
  }

  async remove(id: string): Promise<void> {
    const proveedor = await this.findOne(id);
    proveedor.visible = false;
    await this.proveedorRepository.save(proveedor);
  }
}
