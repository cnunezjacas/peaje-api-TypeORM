import {
  Injectable,
  NotFoundException,
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Estaciones } from '../entities/estaciones.entity';
import { CreateEstacionesDto } from '../dtos/create-estaciones.dto';
import { UpdateEstacionesDto } from '../dtos/update-estaciones.dto';
import { QueryEstacionesDto } from '../dtos/query-estaciones.dto';

@Injectable()
export class EstacionesService {
  constructor(
    @InjectRepository(Estaciones)
    private readonly estacionesRepository: Repository<Estaciones>,
  ) {}

  async create(dto: CreateEstacionesDto): Promise<Estaciones> {
    try {
      // Validar unicidad de codigo
      const existente = await this.estacionesRepository.findOne({
        where: { codigo: dto.codigo },
      });

      if (existente) {
        throw new ConflictException(
          `El código '${dto.codigo}' ya está en uso.`,
        );
      }

      const estacion = this.estacionesRepository.create({
        ...dto,
        provincia: { id: dto.provincia_id } as any,
        municipio: { id: dto.municipio_id } as any,
        /*  cuentaCuc: { id: dto.cuenta_cuc_id } as any, */
        cuentaCup: { id: dto.cuenta_cup_id } as any,
      });

      const saved = await this.estacionesRepository.save(estacion);
      return this.findOne(saved.id);
    } catch (error) {
      if (error instanceof ConflictException) throw error;
      throw new InternalServerErrorException(
        `Error al crear la estación: ${error.message}`,
      );
    }
  }

  async findAll(query: QueryEstacionesDto) {
    try {
      const { search, page = 1, limit = 10 } = query;
      const skip = (page - 1) * limit;

      const qb = this.estacionesRepository
        .createQueryBuilder('e')
        .leftJoinAndSelect('e.provincia', 'provincia')
        .leftJoinAndSelect('e.municipio', 'municipio')
        /* .leftJoinAndSelect('e.cuentaCuc', 'cuentaCuc') */
        .leftJoinAndSelect('e.cuentaCup', 'cuentaCup')
        .where('e.visible = :visible', { visible: true });

      if (search) {
        qb.andWhere(
          '(LOWER(e.codigo) LIKE :search OR LOWER(e.nombre) LIKE :search OR LOWER(e.direccion) LIKE :search)',
          { search: `%${search.toLowerCase()}%` },
        );
      }

      const [data, total] = await qb
        .orderBy('e.nombre', 'ASC')
        .skip(skip)
        .take(limit)
        .getManyAndCount();

      return {
        data,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      };
    } catch (error) {
      throw new InternalServerErrorException(
        `Error al obtener estaciones: ${error.message}`,
      );
    }
  }

  async findOne(id: string): Promise<Estaciones> {
    try {
      const estacion = await this.estacionesRepository.findOne({
        where: { id, visible: true },
        relations: ['provincia', 'municipio' /* , 'cuentaCuc' */, 'cuentaCup'],
      });

      if (!estacion) {
        throw new NotFoundException(`Estación con ID '${id}' no encontrada.`);
      }

      return estacion;
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Error al buscar la estación: ${error.message}`,
      );
    }
  }

  async update(id: string, dto: UpdateEstacionesDto): Promise<Estaciones> {
    try {
      const estacion = await this.findOne(id);

      // Si se actualiza el código, validar unicidad
      if (dto.codigo && dto.codigo !== estacion.codigo) {
        const existente = await this.estacionesRepository.findOne({
          where: { codigo: dto.codigo },
        });

        if (existente) {
          throw new ConflictException(
            `El código '${dto.codigo}' ya está en uso.`,
          );
        }
      }

      // Mapear relaciones si vienen IDs
      if (dto.provincia_id) {
        estacion.provincia = { id: dto.provincia_id } as any;
        estacion.provincia_id = dto.provincia_id;
      }
      if (dto.municipio_id) {
        estacion.municipio = { id: dto.municipio_id } as any;
        estacion.municipio_id = dto.municipio_id;
      }
      /* if (dto.cuenta_cuc_id) {
        estacion.cuentaCuc = { id: dto.cuenta_cuc_id } as any;
        estacion.cuenta_cuc_id = dto.cuenta_cuc_id;
      } */
      if (dto.cuenta_cup_id) {
        estacion.cuentaCup = { id: dto.cuenta_cup_id } as any;
        estacion.cuenta_cup_id = dto.cuenta_cup_id;
      }

      // Asignar campos simples
      const {
        provincia_id,
        municipio_id,
        /*   cuenta_cuc_id, */
        cuenta_cup_id,
        ...camposSimples
      } = dto;
      Object.assign(estacion, camposSimples);

      await this.estacionesRepository.save(estacion);
      return this.findOne(id);
    } catch (error) {
      if (
        error instanceof NotFoundException ||
        error instanceof ConflictException
      )
        throw error;
      throw new InternalServerErrorException(
        `Error al actualizar la estación: ${error.message}`,
      );
    }
  }

  async remove(id: string): Promise<{ message: string }> {
    try {
      const estacion = await this.findOne(id);

      // Soft delete: marcar como no visible
      estacion.visible = false;
      await this.estacionesRepository.save(estacion);

      return {
        message: `Estación '${estacion.nombre}' eliminada correctamente.`,
      };
    } catch (error) {
      if (error instanceof NotFoundException) throw error;
      throw new InternalServerErrorException(
        `Error al eliminar la estación: ${error.message}`,
      );
    }
  }
}
