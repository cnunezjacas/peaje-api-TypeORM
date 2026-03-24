import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PuntoVenta } from '../entities/punto-venta.entity';
import {
  CreatePuntoVentaDto,
  UpdatePuntoVentaDto,
  QueryPuntoVentaDto,
  PaginatedResult,
} from '../dtos/punto-venta.dto';

@Injectable()
export class PuntoVentaService {
  constructor(
    @InjectRepository(PuntoVenta)
    private readonly puntoVentaRepository: Repository<PuntoVenta>,
  ) {}

  async create(createDto: CreatePuntoVentaDto): Promise<PuntoVenta> {
    const existing = await this.puntoVentaRepository.findOneBy({
      codigo: createDto.codigo,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un punto de venta con el código "${createDto.codigo}"`,
      );
    }
    const puntoVenta = this.puntoVentaRepository.create(createDto);
    return await this.puntoVentaRepository.save(puntoVenta);
  }

  async findAll(
    query: QueryPuntoVentaDto,
  ): Promise<PaginatedResult<PuntoVenta>> {
    const { page = 1, limit = 10, peaje_id, search } = query;
    const skip = (page - 1) * limit;

    const qb = this.puntoVentaRepository
      .createQueryBuilder('pv')
      .leftJoinAndSelect('pv.peaje', 'peaje')
      .where('pv.visible = :visible', { visible: true });

    if (peaje_id) {
      qb.andWhere('pv.peaje_id = :peaje_id', { peaje_id });
    }

    if (search) {
      qb.andWhere(
        '(LOWER(pv.codigo) LIKE LOWER(:search) OR LOWER(pv.descripcion) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await qb
      .skip(skip)
      .take(limit)
      .orderBy('pv.codigo', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<PuntoVenta> {
    const puntoVenta = await this.puntoVentaRepository.findOne({
      where: { id },
      relations: ['peaje'],
    });
    if (!puntoVenta) {
      throw new NotFoundException(
        `Punto de venta con ID "${id}" no encontrado`,
      );
    }
    return puntoVenta;
  }

  async update(
    id: string,
    updateDto: UpdatePuntoVentaDto,
  ): Promise<PuntoVenta> {
    const puntoVenta = await this.findOne(id);
    Object.assign(puntoVenta, updateDto);
    return await this.puntoVentaRepository.save(puntoVenta);
  }

  async remove(id: string): Promise<void> {
    const puntoVenta = await this.findOne(id);
    puntoVenta.visible = false;
    await this.puntoVentaRepository.save(puntoVenta);
  }
}
