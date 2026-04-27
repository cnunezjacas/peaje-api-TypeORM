import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Operador } from '../entities/operador.entity';
import { Peaje } from '../entities/peaje.entity';
import {
  CreateOperadorDto,
  UpdateOperadorDto,
  QueryOperadorDto,
} from '../dtos/operador.dto';
import { PaginatedResult } from '../dtos/cliente.dto';

@Injectable()
export class OperadorService {
  constructor(
    @InjectRepository(Operador)
    private readonly operadorRepository: Repository<Operador>,
    @InjectRepository(Peaje)
    private readonly peajeRepository: Repository<Peaje>,
  ) {}

  async create(createOperadorDto: CreateOperadorDto): Promise<Operador> {
    const { peajeId, ...rest } = createOperadorDto;

    const existing = await this.operadorRepository.findOneBy({
      codigo: rest.codigo,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un operador con el código "${rest.codigo}"`,
      );
    }

    const peaje = await this.peajeRepository.findOneBy({ id: peajeId });
    if (!peaje) {
      throw new NotFoundException(`Peaje con ID "${peajeId}" no encontrado`);
    }

    const operador = this.operadorRepository.create({
      ...rest,
      peaje,
    });

    return await this.operadorRepository.save(operador);
  }

  async findAll(query: QueryOperadorDto): Promise<PaginatedResult<Operador>> {
    const { page = 1, limit = 10, search, peajeId } = query;
    const skip = (page - 1) * limit;

    const qb = this.operadorRepository
      .createQueryBuilder('o')
      .leftJoinAndSelect('o.peaje', 'peaje')
      .where('o.visible = :visible', { visible: true });

    if (search) {
      qb.andWhere(
        '(LOWER(o.nombre) LIKE LOWER(:search) OR LOWER(o.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (peajeId) {
      qb.andWhere('peaje.id = :peajeId', { peajeId });
    }

    const [data, total] = await qb
      .skip(skip)
      .take(limit)
      .orderBy('o.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Operador> {
    const operador = await this.operadorRepository.findOne({
      where: { id },
      relations: ['peaje'],
    });
    if (!operador) {
      throw new NotFoundException(`Operador con ID "${id}" no encontrado`);
    }
    return operador;
  }

  async update(
    id: string,
    updateOperadorDto: UpdateOperadorDto,
  ): Promise<Operador> {
    const { peajeId, ...rest } = updateOperadorDto;
    const operador = await this.findOne(id);

    if (peajeId) {
      const peaje = await this.peajeRepository.findOneBy({ id: peajeId });
      if (!peaje) {
        throw new NotFoundException(`Peaje con ID "${peajeId}" no encontrado`);
      }
      operador.peaje = peaje;
    }

    Object.assign(operador, rest);
    return await this.operadorRepository.save(operador);
  }

  async remove(id: string): Promise<void> {
    const operador = await this.findOne(id);
    operador.visible = false;
    await this.operadorRepository.save(operador);
  }
}
