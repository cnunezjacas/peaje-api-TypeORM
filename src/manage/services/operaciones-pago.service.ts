import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OperacionesPago } from '../entities/operaciones-pago.entity';
import {
  QueryOperacionesPagoDto,
  PaginatedOperacionesPagoResult,
  CreateOperacionesPagoDto,
} from '../dtos/operaciones-pago.dto';

@Injectable()
export class OperacionesPagoService {
  constructor(
    @InjectRepository(OperacionesPago)
    private readonly operacionesPagoRepository: Repository<OperacionesPago>,
  ) {}

  async create(createDto: CreateOperacionesPagoDto): Promise<OperacionesPago> {
    const { oAuthClientId, ...rest } = createDto;
    const operacion = this.operacionesPagoRepository.create({
      ...rest,
      oAuthClient: oAuthClientId ? { id: oAuthClientId } : undefined,
    });
    return await this.operacionesPagoRepository.save(operacion);
  }

  async findAll(
    query: QueryOperacionesPagoDto,
  ): Promise<PaginatedOperacionesPagoResult> {
    const { page = 1, limit = 10, metodo_pago, startDate, endDate } = query;
    const skip = (page - 1) * limit;

    const qb = this.operacionesPagoRepository
      .createQueryBuilder('op')
      .leftJoinAndSelect('op.oAuthClient', 'oAuthClient');

    if (metodo_pago) {
      qb.andWhere('op.metodo_pago = :metodo_pago', { metodo_pago });
    }

    if (startDate) {
      qb.andWhere('op.momento_operacion >= :startDate', { startDate });
    }

    if (endDate) {
      qb.andWhere('op.momento_operacion <= :endDate', { endDate });
    }

    const [data, total] = await qb
      .skip(skip)
      .take(limit)
      .orderBy('op.momento_operacion', 'DESC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }
}
