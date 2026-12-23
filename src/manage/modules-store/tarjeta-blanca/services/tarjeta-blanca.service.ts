import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TarjetaBlanca } from '../entities/tarjeta-blanca.entity';
import { CostoTarjetaBlanca } from '../entities/costo-tarjeta-blanca.entity';
import { CreateTarjetaBlancaDto } from '../dtos/create-tarjeta-blanca.dto';
import { UpdateTarjetaBlancaDto } from '../dtos/update-tarjeta-blanca.dto';
import { QueryTarjetaBlancaDto } from '../dtos/query-tarjeta-blanca.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class TarjetaBlancaService {
  constructor(
    @InjectRepository(TarjetaBlanca)
    private readonly tarjetaBlancaRepository: Repository<TarjetaBlanca>,
    @InjectRepository(CostoTarjetaBlanca)
    private readonly costoRepository: Repository<CostoTarjetaBlanca>,
  ) {}

  async create(
    createTarjetaBlancaDto: CreateTarjetaBlancaDto,
  ): Promise<TarjetaBlanca> {
    // Buscar tarjeta activa con el mismo código
    const existingByCodigo = await this.tarjetaBlancaRepository.findOne({
      where: { codigo: createTarjetaBlancaDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe una tarjeta blanca activa con el código ${createTarjetaBlancaDto.codigo}`,
      );
    }

    // Buscar si existe una tarjeta eliminada con ese código (para reactivarla)
    const deletedTarjeta = await this.tarjetaBlancaRepository.findOne({
      where: { codigo: createTarjetaBlancaDto.codigo, visible: false },
      relations: ['costos'],
    });

    if (deletedTarjeta) {
      // Reactivar la tarjeta eliminada con los nuevos datos
      deletedTarjeta.descripcion =
        createTarjetaBlancaDto.descripcion ?? deletedTarjeta.descripcion;
      deletedTarjeta.balance = createTarjetaBlancaDto.balance ?? 0;
      deletedTarjeta.sam = createTarjetaBlancaDto.sam ?? false;
      deletedTarjeta.visible = true;

      // Eliminar costos anteriores
      if (deletedTarjeta.costos && deletedTarjeta.costos.length > 0) {
        await this.costoRepository.remove(deletedTarjeta.costos);
      }

      // Crear nuevos costos
      if (
        createTarjetaBlancaDto.costos &&
        createTarjetaBlancaDto.costos.length > 0
      ) {
        const nuevosCostos = createTarjetaBlancaDto.costos.map((costoDto) => {
          return this.costoRepository.create({
            moneda_id: costoDto.moneda_id,
            costo: costoDto.costo,
            tarjeta_blanca: deletedTarjeta,
          });
        });
        deletedTarjeta.costos = nuevosCostos;
      } else {
        deletedTarjeta.costos = [];
      }

      return await this.tarjetaBlancaRepository.save(deletedTarjeta);
    }

    // Crear nueva tarjeta con sus costos
    const tarjeta = this.tarjetaBlancaRepository.create({
      codigo: createTarjetaBlancaDto.codigo,
      descripcion: createTarjetaBlancaDto.descripcion,
      balance: createTarjetaBlancaDto.balance ?? 0,
      sam: createTarjetaBlancaDto.sam ?? false,
    });

    if (
      createTarjetaBlancaDto.costos &&
      createTarjetaBlancaDto.costos.length > 0
    ) {
      const costos = createTarjetaBlancaDto.costos.map((costoDto) => {
        return this.costoRepository.create({
          moneda_id: costoDto.moneda_id,
          costo: costoDto.costo,
        });
      });
      tarjeta.costos = costos;
    }

    return await this.tarjetaBlancaRepository.save(tarjeta);
  }

  async findAll(
    queryDto: QueryTarjetaBlancaDto,
  ): Promise<PaginatedResultInterface<TarjetaBlanca>> {
    const { page = 1, limit = 10, search, sam } = queryDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.tarjetaBlancaRepository
      .createQueryBuilder('tb')
      .leftJoinAndSelect('tb.costos', 'costos')
      .leftJoinAndSelect('costos.moneda', 'moneda')
      .where('tb.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(tb.codigo) LIKE LOWER(:search) OR LOWER(tb.descripcion) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (sam !== undefined) {
      queryBuilder.andWhere('tb.sam = :sam', { sam });
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('tb.codigo', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<TarjetaBlanca> {
    const tarjeta = await this.tarjetaBlancaRepository.findOne({
      where: { id, visible: true },
      relations: ['costos', 'costos.moneda'],
    });

    if (!tarjeta) {
      throw new NotFoundException(`Tarjeta blanca con ID ${id} no encontrada`);
    }

    return tarjeta;
  }

  async update(
    id: string,
    updateDto: UpdateTarjetaBlancaDto,
  ): Promise<TarjetaBlanca> {
    const tarjeta = await this.findOne(id);

    // Validar unicidad de código si se está actualizando
    if (updateDto.codigo && updateDto.codigo !== tarjeta.codigo) {
      const existing = await this.tarjetaBlancaRepository.findOne({
        where: { codigo: updateDto.codigo, visible: true },
      });

      if (existing) {
        throw new ConflictException(
          `Ya existe una tarjeta blanca activa con el código ${updateDto.codigo}`,
        );
      }
    }

    // Actualizar campos básicos
    tarjeta.codigo = updateDto.codigo ?? tarjeta.codigo;
    tarjeta.descripcion = updateDto.descripcion ?? tarjeta.descripcion;
    tarjeta.balance = updateDto.balance ?? tarjeta.balance;
    tarjeta.sam = updateDto.sam ?? tarjeta.sam;

    // Guardar solo la entidad padre (sin relaciones)
    await this.tarjetaBlancaRepository.save(tarjeta);

    // Actualizar costos si se proporcionan
    if (updateDto.costos !== undefined) {
      // Eliminar costos antiguos
      await this.costoRepository.delete({ tarjeta_blanca_id: id });

      // Crear nuevos costos
      if (updateDto.costos && updateDto.costos.length > 0) {
        const nuevosCostos = updateDto.costos.map((costoDto) => {
          return this.costoRepository.create({
            moneda_id: costoDto.moneda_id,
            costo: costoDto.costo,
            tarjeta_blanca_id: id,
          });
        });
        await this.costoRepository.save(nuevosCostos);
      }
    }

    // Retornar la entidad actualizada con sus relaciones
    return this.findOne(id);
  }
  async delete(id: string): Promise<boolean> {
    const tarjeta = await this.findOne(id);
    tarjeta.visible = false;
    const result = await this.tarjetaBlancaRepository.save(tarjeta);
    return !!result;
  }
}
