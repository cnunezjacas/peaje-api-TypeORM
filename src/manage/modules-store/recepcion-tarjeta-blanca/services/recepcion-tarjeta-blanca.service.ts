import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RecepcionTarjetaBlanca } from '../entities/recepcion-tarjeta-blanca.entity';
import { CreateRecepcionTarjetaBlancaDto } from '../dtos/create-recepcion-tarjeta-blanca.dto';
import { UpdateRecepcionTarjetaBlancaDto } from '../dtos/update-recepcion-tarjeta-blanca.dto';
import { QueryRecepcionTarjetaBlancaDto } from '../dtos/query-recepcion-tarjeta-blanca.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class RecepcionTarjetaBlancaService {
  constructor(
    @InjectRepository(RecepcionTarjetaBlanca)
    private readonly recepcionRepository: Repository<RecepcionTarjetaBlanca>,
  ) {}

  async create(
    createDto: CreateRecepcionTarjetaBlancaDto,
  ): Promise<RecepcionTarjetaBlanca> {
    // Buscar recepción activa con el mismo número
    const existingByNumero = await this.recepcionRepository.findOne({
      where: { numero: createDto.numero, visible: true },
    });

    if (existingByNumero) {
      throw new ConflictException(
        `Ya existe una recepción activa con el número ${createDto.numero}`,
      );
    }

    // Buscar si existe una recepción eliminada con ese número (para reactivarla)
    const deletedRecepcion = await this.recepcionRepository.findOne({
      where: { numero: createDto.numero, visible: false },
    });

    if (deletedRecepcion) {
      // Reactivar la recepción eliminada con los nuevos datos
      Object.assign(deletedRecepcion, {
        fecha: createDto.fecha,
        producto_id: createDto.producto_id,
        cantidad: createDto.cantidad,
        proveedor_id: createDto.proveedor_id,
        existencias: createDto.existencias ?? 0,
        no_factura: createDto.no_factura ?? null,
        moneda_cheque_id: createDto.moneda_cheque_id ?? null,
        cheque: createDto.cheque ?? null,
        moneda_costo_id: createDto.moneda_costo_id ?? null,
        costos: createDto.costos ?? null,
        registrado: createDto.registrado ?? null,
        visible: true,
      });

      return await this.recepcionRepository.save(deletedRecepcion);
    }

    // Crear nueva recepción
    const recepcion = this.recepcionRepository.create({
      numero: createDto.numero,
      fecha: createDto.fecha,
      producto_id: createDto.producto_id,
      cantidad: createDto.cantidad,
      proveedor_id: createDto.proveedor_id,
      existencias: createDto.existencias ?? 0,
      no_factura: createDto.no_factura ?? null,
      moneda_cheque_id: createDto.moneda_cheque_id ?? null,
      cheque: createDto.cheque ?? null,
      moneda_costo_id: createDto.moneda_costo_id ?? null,
      costos: createDto.costos ?? null,
      registrado: createDto.registrado ?? null,
    });

    return await this.recepcionRepository.save(recepcion);
  }

  async findAll(
    queryDto: QueryRecepcionTarjetaBlancaDto,
  ): Promise<PaginatedResultInterface<RecepcionTarjetaBlanca>> {
    const {
      page = 1,
      limit = 10,
      search,
      producto_id,
      proveedor_id,
    } = queryDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.recepcionRepository
      .createQueryBuilder('r')
      .leftJoinAndSelect('r.producto', 'producto')
      .leftJoinAndSelect('r.proveedor', 'proveedor')
      .leftJoinAndSelect('r.moneda_cheque', 'moneda_cheque')
      .leftJoinAndSelect('r.moneda_costo', 'moneda_costo')
      .where('r.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(r.numero) LIKE LOWER(:search) OR LOWER(r.no_factura) LIKE LOWER(:search) OR LOWER(r.registrado) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (producto_id) {
      queryBuilder.andWhere('r.producto_id = :producto_id', { producto_id });
    }

    if (proveedor_id) {
      queryBuilder.andWhere('r.proveedor_id = :proveedor_id', { proveedor_id });
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('r.fecha', 'DESC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<RecepcionTarjetaBlanca> {
    const recepcion = await this.recepcionRepository.findOne({
      where: { id, visible: true },
      relations: ['producto', 'proveedor', 'moneda_cheque', 'moneda_costo'],
    });

    if (!recepcion) {
      throw new NotFoundException(`Recepción con ID ${id} no encontrada`);
    }

    return recepcion;
  }

  async update(
    id: string,
    updateDto: UpdateRecepcionTarjetaBlancaDto,
  ): Promise<RecepcionTarjetaBlanca> {
    const recepcion = await this.findOne(id);

    // Validar unicidad de número si se está actualizando
    if (updateDto.numero && updateDto.numero !== recepcion.numero) {
      const existing = await this.recepcionRepository.findOne({
        where: { numero: updateDto.numero, visible: true },
      });

      if (existing) {
        throw new ConflictException(
          `Ya existe una recepción activa con el número ${updateDto.numero}`,
        );
      }
    }

    Object.assign(recepcion, updateDto);
    await this.recepcionRepository.save(recepcion);
    return this.findOne(id);
  }

  async delete(id: string): Promise<boolean> {
    const recepcion = await this.findOne(id);
    recepcion.visible = false;
    const result = await this.recepcionRepository.save(recepcion);
    return !!result;
  }
}
