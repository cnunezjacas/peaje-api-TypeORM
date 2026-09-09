import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Exento } from '../entities/exento.entity';
import { CreateExentoDto } from '../dtos/create-exento.dto';
import { UpdateExentoDto } from '../dtos/update-exento.dto';
import { QueryExentoDto } from '../dtos/query-exento.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class ExentoService {
  constructor(
    @InjectRepository(Exento)
    private readonly exentoRepository: Repository<Exento>,
  ) {}

  async create(createExentoDto: CreateExentoDto): Promise<Exento> {
    // Buscar exento activo con el mismo nombre
    const existingByName = await this.exentoRepository.findOne({
      where: { nombre: createExentoDto.nombre, visible: true },
    });

    if (existingByName) {
      throw new ConflictException(
        `Ya existe un exento activo con el nombre ${createExentoDto.nombre}`,
      );
    }

    // Buscar exento activo con el mismo código
    const existingByCodigo = await this.exentoRepository.findOne({
      where: { codigo: createExentoDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe un exento activo con el código ${createExentoDto.codigo}`,
      );
    }

    // Buscar si existe un exento eliminado con ese nombre (para reactivarlo)
    const deletedExento = await this.exentoRepository.findOne({
      where: { nombre: createExentoDto.nombre, visible: false },
    });

    if (deletedExento) {
      // Reactivar el exento eliminado con los nuevos datos
      deletedExento.codigo = createExentoDto.codigo;
      deletedExento.nomenclador = createExentoDto.nomenclador;
      deletedExento.detalles = createExentoDto.detalles;
      deletedExento.visible = true;
      return await this.exentoRepository.save(deletedExento);
    }

    const exento = this.exentoRepository.create(createExentoDto);
    return await this.exentoRepository.save(exento);
  }

  async findAll(
    queryExentoDto: QueryExentoDto,
  ): Promise<PaginatedResultInterface<Exento>> {
    const { page = 1, limit = 10, search } = queryExentoDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.exentoRepository
      .createQueryBuilder('e')
      .where('e.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(e.nombre) LIKE LOWER(:search) OR LOWER(e.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('e.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Exento> {
    const exento = await this.exentoRepository.findOne({
      where: { id, visible: true },
    });

    if (!exento) {
      throw new NotFoundException(`Exento con ID ${id} no encontrado`);
    }

    return exento;
  }

  async update(id: string, updateExentoDto: UpdateExentoDto): Promise<Exento> {
    const exento = await this.findOne(id);

    // Validar unicidad de nombre si se está actualizando
    if (updateExentoDto.nombre && updateExentoDto.nombre !== exento.nombre) {
      const existingByName = await this.exentoRepository.findOne({
        where: { nombre: updateExentoDto.nombre, visible: true },
      });

      if (existingByName) {
        throw new ConflictException(
          `Ya existe un exento activo con el nombre ${updateExentoDto.nombre}`,
        );
      }
    }

    // Validar unicidad de código si se está actualizando
    if (updateExentoDto.codigo && updateExentoDto.codigo !== exento.codigo) {
      const existingByCodigo = await this.exentoRepository.findOne({
        where: { codigo: updateExentoDto.codigo, visible: true },
      });

      if (existingByCodigo) {
        throw new ConflictException(
          `Ya existe un exento activo con el código ${updateExentoDto.codigo}`,
        );
      }
    }

    Object.assign(exento, updateExentoDto);
    return await this.exentoRepository.save(exento);
  }

  async delete(id: string): Promise<boolean> {
    const exento = await this.findOne(id);
    exento.visible = false;
    const result = await this.exentoRepository.save(exento);
    return !!result;
  }
}
