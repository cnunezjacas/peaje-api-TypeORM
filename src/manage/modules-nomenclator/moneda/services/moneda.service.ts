import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Moneda } from '../entities/moneda.entity';
import { CreateMonedaDto } from '../dtos/create-moneda.dto';
import { UpdateMonedaDto } from '../dtos/update-moneda.dto';
import { QueryMonedaDto } from '../dtos/query-moneda.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class MonedaService {
  constructor(
    @InjectRepository(Moneda)
    private readonly monedaRepository: Repository<Moneda>,
  ) {}

  async create(createMonedaDto: CreateMonedaDto): Promise<Moneda> {
    // Buscar moneda activa con el mismo nombre
    const existingByName = await this.monedaRepository.findOne({
      where: { nombre: createMonedaDto.nombre, visible: true },
    });

    if (existingByName) {
      throw new ConflictException(
        `Ya existe una moneda activa con el nombre ${createMonedaDto.nombre}`,
      );
    }

    // Buscar moneda activa con las mismas siglas
    const existingBySiglas = await this.monedaRepository.findOne({
      where: { siglas: createMonedaDto.siglas, visible: true },
    });

    if (existingBySiglas) {
      throw new ConflictException(
        `Ya existe una moneda activa con las siglas ${createMonedaDto.siglas}`,
      );
    }

    // Buscar si existe una moneda eliminada con ese nombre (para reactivarla)
    const deletedMoneda = await this.monedaRepository.findOne({
      where: { nombre: createMonedaDto.nombre, visible: false },
    });

    if (deletedMoneda) {
      // Reactivar la moneda eliminada con los nuevos datos
      deletedMoneda.siglas = createMonedaDto.siglas;
      deletedMoneda.nomenclador = createMonedaDto.nomenclador;
      deletedMoneda.tasa = createMonedaDto.tasa;
      deletedMoneda.condor = createMonedaDto.condor;
      deletedMoneda.moneda = createMonedaDto.moneda;
      deletedMoneda.visible = true;
      return await this.monedaRepository.save(deletedMoneda);
    }

    const moneda = this.monedaRepository.create(createMonedaDto);
    return await this.monedaRepository.save(moneda);
  }

  async findAll(
    queryMonedaDto: QueryMonedaDto,
  ): Promise<PaginatedResultInterface<Moneda>> {
    const { page = 1, limit = 10, search } = queryMonedaDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.monedaRepository
      .createQueryBuilder('m')
      .where('m.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(m.nombre) LIKE LOWER(:search) OR LOWER(m.siglas) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('m.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Moneda> {
    const moneda = await this.monedaRepository.findOne({
      where: { id, visible: true },
    });

    if (!moneda) {
      throw new NotFoundException(`Moneda con ID ${id} no encontrada`);
    }

    return moneda;
  }

  async update(id: string, updateMonedaDto: UpdateMonedaDto): Promise<Moneda> {
    const moneda = await this.findOne(id);

    // Validar unicidad de nombre si se está actualizando
    if (updateMonedaDto.nombre && updateMonedaDto.nombre !== moneda.nombre) {
      const existingByName = await this.monedaRepository.findOne({
        where: { nombre: updateMonedaDto.nombre, visible: true },
      });

      if (existingByName) {
        throw new ConflictException(
          `Ya existe una moneda activa con el nombre ${updateMonedaDto.nombre}`,
        );
      }
    }

    // Validar unicidad de siglas si se está actualizando
    if (updateMonedaDto.siglas && updateMonedaDto.siglas !== moneda.siglas) {
      const existingBySiglas = await this.monedaRepository.findOne({
        where: { siglas: updateMonedaDto.siglas, visible: true },
      });

      if (existingBySiglas) {
        throw new ConflictException(
          `Ya existe una moneda activa con las siglas ${updateMonedaDto.siglas}`,
        );
      }
    }

    Object.assign(moneda, updateMonedaDto);
    return await this.monedaRepository.save(moneda);
  }

  async delete(id: string): Promise<boolean> {
    const moneda = await this.findOne(id);
    moneda.visible = false;
    const result = await this.monedaRepository.save(moneda);
    return !!result;
  }
}
