import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TarjetaProducida } from '../entities/tarjeta-producida.entity';
import { CreateTarjetaProducidaDto } from '../dtos/create-tarjeta-producida.dto';
import { UpdateTarjetaProducidaDto } from '../dtos/update-tarjeta-producida.dto';
import { QueryTarjetaProducidaDto } from '../dtos/query-tarjeta-producida.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class TarjetaProducidaService {
  constructor(
    @InjectRepository(TarjetaProducida)
    private readonly tarjetaProducidaRepository: Repository<TarjetaProducida>,
  ) {}

  async create(
    createDto: CreateTarjetaProducidaDto,
  ): Promise<TarjetaProducida> {
    // Buscar tarjeta activa con el mismo código
    const existingByCodigo = await this.tarjetaProducidaRepository.findOne({
      where: { codigo: createDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe una tarjeta producida activa con el código ${createDto.codigo}`,
      );
    }

    // Buscar si existe una tarjeta eliminada con ese código (para reactivarla)
    const deletedTarjeta = await this.tarjetaProducidaRepository.findOne({
      where: { codigo: createDto.codigo, visible: false },
    });

    if (deletedTarjeta) {
      // Reactivar la tarjeta eliminada con los nuevos datos
      deletedTarjeta.descripcion =
        createDto.descripcion ?? deletedTarjeta.descripcion;
      deletedTarjeta.modelo = createDto.modelo ?? deletedTarjeta.modelo;
      deletedTarjeta.categoria =
        createDto.categoria ?? deletedTarjeta.categoria;
      deletedTarjeta.balance = createDto.balance ?? deletedTarjeta.balance;
      deletedTarjeta.precio_venta =
        createDto.precio_venta ?? deletedTarjeta.precio_venta;
      deletedTarjeta.moneda_id =
        createDto.moneda_id ?? deletedTarjeta.moneda_id;
      deletedTarjeta.anverso = createDto.anverso ?? null;
      deletedTarjeta.fichero_chip = createDto.fichero_chip ?? null;
      deletedTarjeta.bin = createDto.bin ?? null;
      deletedTarjeta.expira = createDto.expira ?? deletedTarjeta.expira;
      deletedTarjeta.mostrar_moneda =
        createDto.mostrar_moneda ?? deletedTarjeta.mostrar_moneda;
      deletedTarjeta.importe = createDto.importe ?? deletedTarjeta.importe;
      deletedTarjeta.sam = createDto.sam ?? deletedTarjeta.sam;
      deletedTarjeta.visible = true;

      return await this.tarjetaProducidaRepository.save(deletedTarjeta);
    }

    // ✅ Crear nueva tarjeta usando asignación directa (evita problemas de tipado)
    const tarjeta = new TarjetaProducida();
    tarjeta.codigo = createDto.codigo;
    tarjeta.descripcion = createDto.descripcion;
    tarjeta.modelo = createDto.modelo;
    tarjeta.categoria = createDto.categoria;
    tarjeta.balance = createDto.balance ?? 0;
    tarjeta.precio_venta = createDto.precio_venta ?? 0;
    tarjeta.moneda_id = createDto.moneda_id;
    tarjeta.anverso = createDto.anverso ?? null;
    tarjeta.fichero_chip = createDto.fichero_chip ?? null;
    tarjeta.bin = createDto.bin ?? null;
    tarjeta.expira = createDto.expira ?? false;
    tarjeta.mostrar_moneda = createDto.mostrar_moneda ?? false;
    tarjeta.importe = createDto.importe ?? false;
    tarjeta.sam = createDto.sam ?? false;

    return await this.tarjetaProducidaRepository.save(tarjeta);
  }

  async findAll(
    queryDto: QueryTarjetaProducidaDto,
  ): Promise<PaginatedResultInterface<TarjetaProducida>> {
    const { page = 1, limit = 10, search, modelo, categoria, sam } = queryDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.tarjetaProducidaRepository
      .createQueryBuilder('tp')
      .leftJoinAndSelect('tp.moneda', 'moneda')
      .where('tp.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(tp.codigo) LIKE LOWER(:search) OR LOWER(tp.descripcion) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (modelo) {
      queryBuilder.andWhere('tp.modelo = :modelo', { modelo });
    }

    if (categoria) {
      queryBuilder.andWhere('tp.categoria = :categoria', { categoria });
    }

    if (sam !== undefined) {
      queryBuilder.andWhere('tp.sam = :sam', { sam });
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('tp.codigo', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<TarjetaProducida> {
    const tarjeta = await this.tarjetaProducidaRepository.findOne({
      where: { id, visible: true },
      relations: ['moneda'],
    });

    if (!tarjeta) {
      throw new NotFoundException(
        `Tarjeta producida con ID ${id} no encontrada`,
      );
    }

    return tarjeta;
  }

  async update(
    id: string,
    updateDto: UpdateTarjetaProducidaDto,
  ): Promise<TarjetaProducida> {
    const tarjeta = await this.findOne(id);

    // Validar unicidad de código si se está actualizando
    if (updateDto.codigo && updateDto.codigo !== tarjeta.codigo) {
      const existing = await this.tarjetaProducidaRepository.findOne({
        where: { codigo: updateDto.codigo, visible: true },
      });

      if (existing) {
        throw new ConflictException(
          `Ya existe una tarjeta producida activa con el código ${updateDto.codigo}`,
        );
      }
    }

    // Actualizar campos
    tarjeta.codigo = updateDto.codigo ?? tarjeta.codigo;
    tarjeta.descripcion = updateDto.descripcion ?? tarjeta.descripcion;
    tarjeta.modelo = updateDto.modelo ?? tarjeta.modelo;
    tarjeta.categoria = updateDto.categoria ?? tarjeta.categoria;
    tarjeta.balance = updateDto.balance ?? tarjeta.balance;
    tarjeta.precio_venta = updateDto.precio_venta ?? tarjeta.precio_venta;
    tarjeta.moneda_id = updateDto.moneda_id ?? tarjeta.moneda_id;
    tarjeta.anverso = updateDto.anverso ?? tarjeta.anverso;
    tarjeta.fichero_chip = updateDto.fichero_chip ?? tarjeta.fichero_chip;
    tarjeta.bin = updateDto.bin ?? tarjeta.bin;
    tarjeta.expira = updateDto.expira ?? tarjeta.expira;
    tarjeta.mostrar_moneda = updateDto.mostrar_moneda ?? tarjeta.mostrar_moneda;
    tarjeta.importe = updateDto.importe ?? tarjeta.importe;
    tarjeta.sam = updateDto.sam ?? tarjeta.sam;

    await this.tarjetaProducidaRepository.save(tarjeta);
    return this.findOne(id);
  }

  async delete(id: string): Promise<boolean> {
    const tarjeta = await this.findOne(id);
    tarjeta.visible = false;
    const result = await this.tarjetaProducidaRepository.save(tarjeta);
    return !!result;
  }
}
