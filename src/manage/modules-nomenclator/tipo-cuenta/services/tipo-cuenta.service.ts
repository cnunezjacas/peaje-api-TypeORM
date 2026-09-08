import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TipoCuenta } from '../entities/tipo-cuenta.entity';
import { CreateTipoCuentaDto } from '../dtos/create-tipo-cuenta.dto';
import { UpdateTipoCuentaDto } from '../dtos/update-tipo-cuenta.dto';
import { QueryTipoCuentaDto } from '../dtos/query-tipo-cuenta.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class TipoCuentaService {
  constructor(
    @InjectRepository(TipoCuenta)
    private readonly tipoCuentaRepository: Repository<TipoCuenta>,
  ) {}

  async create(createTipoCuentaDto: CreateTipoCuentaDto): Promise<TipoCuenta> {
    // Buscar tipo de cuenta activo con el mismo nombre
    const existingByName = await this.tipoCuentaRepository.findOne({
      where: { nombre: createTipoCuentaDto.nombre, visible: true },
    });

    if (existingByName) {
      throw new ConflictException(
        `Ya existe un tipo de cuenta activo con el nombre ${createTipoCuentaDto.nombre}`,
      );
    }

    // Buscar tipo de cuenta activo con el mismo código
    const existingByCodigo = await this.tipoCuentaRepository.findOne({
      where: { codigo: createTipoCuentaDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe un tipo de cuenta activo con el código ${createTipoCuentaDto.codigo}`,
      );
    }

    // Buscar si existe un tipo de cuenta eliminado con ese nombre (para reactivarlo)
    const deletedTipoCuenta = await this.tipoCuentaRepository.findOne({
      where: { nombre: createTipoCuentaDto.nombre, visible: false },
    });

    if (deletedTipoCuenta) {
      // Reactivar el tipo de cuenta eliminado con los nuevos datos
      deletedTipoCuenta.codigo = createTipoCuentaDto.codigo;
      deletedTipoCuenta.visible = true;
      return await this.tipoCuentaRepository.save(deletedTipoCuenta);
    }

    const tipoCuenta = this.tipoCuentaRepository.create(createTipoCuentaDto);
    return await this.tipoCuentaRepository.save(tipoCuenta);
  }

  async findAll(
    queryTipoCuentaDto: QueryTipoCuentaDto,
  ): Promise<PaginatedResultInterface<TipoCuenta>> {
    const { page = 1, limit = 10, search } = queryTipoCuentaDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.tipoCuentaRepository
      .createQueryBuilder('tc')
      .where('tc.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(tc.nombre) LIKE LOWER(:search) OR LOWER(tc.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('tc.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<TipoCuenta> {
    const tipoCuenta = await this.tipoCuentaRepository.findOne({
      where: { id, visible: true },
    });

    if (!tipoCuenta) {
      throw new NotFoundException(`Tipo de cuenta con ID ${id} no encontrado`);
    }

    return tipoCuenta;
  }

  async update(
    id: string,
    updateTipoCuentaDto: UpdateTipoCuentaDto,
  ): Promise<TipoCuenta> {
    const tipoCuenta = await this.findOne(id);

    // Validar unicidad de nombre si se está actualizando
    if (
      updateTipoCuentaDto.nombre &&
      updateTipoCuentaDto.nombre !== tipoCuenta.nombre
    ) {
      const existingByName = await this.tipoCuentaRepository.findOne({
        where: { nombre: updateTipoCuentaDto.nombre, visible: true },
      });

      if (existingByName) {
        throw new ConflictException(
          `Ya existe un tipo de cuenta activo con el nombre ${updateTipoCuentaDto.nombre}`,
        );
      }
    }

    // Validar unicidad de código si se está actualizando
    if (
      updateTipoCuentaDto.codigo &&
      updateTipoCuentaDto.codigo !== tipoCuenta.codigo
    ) {
      const existingByCodigo = await this.tipoCuentaRepository.findOne({
        where: { codigo: updateTipoCuentaDto.codigo, visible: true },
      });

      if (existingByCodigo) {
        throw new ConflictException(
          `Ya existe un tipo de cuenta activo con el código ${updateTipoCuentaDto.codigo}`,
        );
      }
    }

    Object.assign(tipoCuenta, updateTipoCuentaDto);
    return await this.tipoCuentaRepository.save(tipoCuenta);
  }

  async delete(id: string): Promise<boolean> {
    const tipoCuenta = await this.findOne(id);
    tipoCuenta.visible = false;
    const result = await this.tipoCuentaRepository.save(tipoCuenta);
    return !!result;
  }
}
