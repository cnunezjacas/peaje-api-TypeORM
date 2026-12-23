import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Provincia } from '../entities/provincia.entity';
import { Municipio } from '../../municipio/entities/municipio.entity';
import { CreateProvinciaDto } from '../dtos/create-provincia.dto';
/* import { UpdateProvinciaDto } from '../dtos/update-provincia.dto'; */
import { QueryProvinciaDto } from '../dtos/query-provincia.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class ProvinciaService {
  constructor(
    @InjectRepository(Provincia)
    private readonly provinciaRepository: Repository<Provincia>,
  ) {}

  async create(createProvinciaDto: CreateProvinciaDto): Promise<Provincia> {
    // Buscar solo entre las visibles (no eliminadas)
    const existing = await this.provinciaRepository.findOne({
      where: {
        codigo: createProvinciaDto.codigo,
        visible: true, // Solo buscar en registros activos
      },
    });

    if (existing) {
      throw new ConflictException(
        `Ya existe una provincia activa con el código ${createProvinciaDto.codigo}`,
      );
    }

    // Buscar si existe una provincia eliminada con ese código
    const deletedProvincia = await this.provinciaRepository.findOne({
      where: {
        codigo: createProvinciaDto.codigo,
        visible: false,
      },
    });

    if (deletedProvincia) {
      // Reactivar la provincia eliminada
      deletedProvincia.nombre = createProvinciaDto.nombre;
      deletedProvincia.visible = true;
      return await this.provinciaRepository.save(deletedProvincia);
    }

    const provincia = this.provinciaRepository.create(createProvinciaDto);
    return await this.provinciaRepository.save(provincia);
  }
  /* Add */

  async findAll(
    queryProvinciaDto: QueryProvinciaDto,
  ): Promise<PaginatedResultInterface<Provincia>> {
    const { page = 1, limit = 10, search } = queryProvinciaDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.provinciaRepository
      .createQueryBuilder('a')
      .where('a.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(a.nombre) LIKE LOWER(:search) OR CAST(a.codigo AS TEXT) LIKE :search)',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('a.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Provincia> {
    const provincia = await this.provinciaRepository.findOne({
      where: { id, visible: true },
    });
    if (!provincia) {
      throw new NotFoundException(`Provincia con ID ${id} no encontrada`);
    }
    return provincia;
  }

  async update(id: string, data: Partial<Provincia>): Promise<Provincia> {
    const provincia = await this.findOne(id);
    Object.assign(provincia, data);
    return await this.provinciaRepository.save(provincia);
  }

  async delete(id: string): Promise<boolean> {
    const provincia = await this.findOne(id);

    // Soft delete en transacción: provincia y sus municipios activos
    const result = await this.provinciaRepository.manager.transaction(
      async (manager) => {
        await manager.update(
          Municipio,
          { provincia_id: provincia.id, visible: true },
          { visible: false },
        );
        provincia.visible = false;
        return await manager.save(provincia);
      },
    );

    return !!result;
  }
}
