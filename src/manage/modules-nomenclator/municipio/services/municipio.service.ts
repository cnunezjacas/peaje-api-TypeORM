import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Municipio } from '../entities/municipio.entity';
import { CreateMunicipioDto } from '../dtos/create-municipio.dto';
/* import { UpdateMunicipioDto } from '../dtos/update-municipio.dto'; */
import { QueryMunicipioDto } from '../dtos/query-municipio.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class MunicipioService {
  constructor(
    @InjectRepository(Municipio)
    private readonly municipioRepository: Repository<Municipio>,
  ) {}

  async create(createMunicipioDto: CreateMunicipioDto): Promise<Municipio> {
    const existing = await this.municipioRepository.findOne({
      where: {
        codigo: createMunicipioDto.codigo,
        visible: true, // Solo buscar en registros activos
      },
    });

    if (existing) {
      throw new ConflictException(
        `Ya existe un municipio con el código ${createMunicipioDto.codigo}`,
      );
    }

    // Buscar si existe una provincia eliminada con ese código
    const deletedMunicipio = await this.municipioRepository.findOne({
      where: {
        codigo: createMunicipioDto.codigo,
        visible: false,
      },
    });

    if (deletedMunicipio) {
      // Reactivar el municipio eliminado
      deletedMunicipio.nombre = createMunicipioDto.nombre;
      deletedMunicipio.visible = true;
      return await this.municipioRepository.save(deletedMunicipio);
    }

    const municipio = this.municipioRepository.create(createMunicipioDto);
    return await this.municipioRepository.save(municipio);
  }

  async findAll(
    queryMunicipioDto: QueryMunicipioDto,
  ): Promise<PaginatedResultInterface<Municipio>> {
    const { page = 1, limit = 10, search, provincia_id } = queryMunicipioDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.municipioRepository
      .createQueryBuilder('m')
      .leftJoinAndSelect('m.provincia', 'provincia')
      .where('m.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(m.nombre) LIKE LOWER(:search) OR CAST(m.codigo AS TEXT) LIKE :search)',
        { search: `%${search}%` },
      );
    }

    if (provincia_id) {
      queryBuilder.andWhere('m.provincia_id = :provincia_id', { provincia_id });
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

  async findOne(id: string): Promise<Municipio> {
    const municipio = await this.municipioRepository.findOne({
      where: { id, visible: true },
      relations: ['provincia'],
    });

    if (!municipio) {
      throw new NotFoundException(`Municipio con ID ${id} no encontrado`);
    }

    return municipio;
  }

  async update(id: string, data: Partial<Municipio>): Promise<Municipio> {
    const municipio = await this.findOne(id);
    Object.assign(municipio, data);
    return await this.municipioRepository.save(municipio);
  }

  async delete(id: string): Promise<boolean> {
    const municipio = await this.findOne(id);
    municipio.visible = false;
    const result = await this.municipioRepository.save(municipio);
    return !!result;
  }

  async findByProvincia(provincia_id: string): Promise<Municipio[]> {
    return this.municipioRepository.find({
      where: { provincia_id, visible: true },
      order: { nombre: 'ASC' },
    });
  }
}
