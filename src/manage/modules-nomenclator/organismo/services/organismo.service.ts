import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organismo } from '../entities/organismo.entity';
import { CreateOrganismoDto } from '../dtos/create-organismo.dto';
import { UpdateOrganismoDto } from '../dtos/update-organismo.dto';
import { QueryOrganismoDto } from '../dtos/query-organismo.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class OrganismoService {
  constructor(
    @InjectRepository(Organismo)
    private readonly organismoRepository: Repository<Organismo>,
  ) {}

  async create(createOrganismoDto: CreateOrganismoDto): Promise<Organismo> {
    // Buscar solo entre los visibles (no eliminados)
    const existing = await this.organismoRepository.findOne({
      where: {
        nombre: createOrganismoDto.nombre,
        visible: true,
      },
    });

    if (existing) {
      throw new ConflictException(
        `Ya existe un organismo activo con el nombre ${createOrganismoDto.nombre}`,
      );
    }

    // Buscar si existe un organismo eliminado con ese nombre
    const deletedOrganismo = await this.organismoRepository.findOne({
      where: {
        nombre: createOrganismoDto.nombre,
        visible: false,
      },
    });

    if (deletedOrganismo) {
      // Reactivar el organismo eliminado
      deletedOrganismo.siglas = createOrganismoDto.siglas;
      deletedOrganismo.visible = true;
      return await this.organismoRepository.save(deletedOrganismo);
    }

    const organismo = this.organismoRepository.create(createOrganismoDto);
    return await this.organismoRepository.save(organismo);
  }

  async findAll(
    queryOrganismoDto: QueryOrganismoDto,
  ): Promise<PaginatedResultInterface<Organismo>> {
    const { page = 1, limit = 10, search } = queryOrganismoDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.organismoRepository
      .createQueryBuilder('o')
      .where('o.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(o.nombre) LIKE LOWER(:search) OR LOWER(o.siglas) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('o.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Organismo> {
    const organismo = await this.organismoRepository.findOne({
      where: { id, visible: true },
    });

    if (!organismo) {
      throw new NotFoundException(`Organismo con ID ${id} no encontrado`);
    }

    return organismo;
  }

  async update(
    id: string,
    updateOrganismoDto: UpdateOrganismoDto,
  ): Promise<Organismo> {
    const organismo = await this.findOne(id);

    // Si se está actualizando el nombre, verificar que no exista en otro organismo activo
    if (
      updateOrganismoDto.nombre &&
      updateOrganismoDto.nombre !== organismo.nombre
    ) {
      const existing = await this.organismoRepository.findOne({
        where: {
          nombre: updateOrganismoDto.nombre,
          visible: true,
        },
      });

      if (existing) {
        throw new ConflictException(
          `Ya existe un organismo activo con el nombre ${updateOrganismoDto.nombre}`,
        );
      }
    }

    Object.assign(organismo, updateOrganismoDto);
    return await this.organismoRepository.save(organismo);
  }

  async delete(id: string): Promise<boolean> {
    const organismo = await this.findOne(id);
    organismo.visible = false;
    const result = await this.organismoRepository.save(organismo);
    return !!result;
  }
}
