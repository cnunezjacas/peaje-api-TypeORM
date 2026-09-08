import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehiculo } from '../entities/vehiculo.entity';
import { CreateVehiculoDto } from '../dtos/create-vehiculo.dto';
import { UpdateVehiculoDto } from '../dtos/update-vehiculo.dto';
import { QueryVehiculoDto } from '../dtos/query-vehiculo.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class VehiculoService {
  constructor(
    @InjectRepository(Vehiculo)
    private readonly vehiculoRepository: Repository<Vehiculo>,
  ) {}

  async create(createVehiculoDto: CreateVehiculoDto): Promise<Vehiculo> {
    // Buscar vehículo activo con el mismo nombre
    const existingByName = await this.vehiculoRepository.findOne({
      where: { nombre: createVehiculoDto.nombre, visible: true },
    });

    if (existingByName) {
      throw new ConflictException(
        `Ya existe un vehículo activo con el nombre ${createVehiculoDto.nombre}`,
      );
    }

    // Buscar vehículo activo con el mismo código
    const existingByCodigo = await this.vehiculoRepository.findOne({
      where: { codigo: createVehiculoDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe un vehículo activo con el código ${createVehiculoDto.codigo}`,
      );
    }

    // Buscar si existe un vehículo eliminado con ese nombre (para reactivarlo)
    const deletedVehiculo = await this.vehiculoRepository.findOne({
      where: { nombre: createVehiculoDto.nombre, visible: false },
    });

    if (deletedVehiculo) {
      // Reactivar el vehículo eliminado con los nuevos datos
      deletedVehiculo.codigo = createVehiculoDto.codigo;
      deletedVehiculo.tasa = createVehiculoDto.tasa;
      deletedVehiculo.nomenclador = createVehiculoDto.nomenclador;
      deletedVehiculo.visible = true;
      return await this.vehiculoRepository.save(deletedVehiculo);
    }

    const vehiculo = this.vehiculoRepository.create(createVehiculoDto);
    return await this.vehiculoRepository.save(vehiculo);
  }

  async findAll(
    queryVehiculoDto: QueryVehiculoDto,
  ): Promise<PaginatedResultInterface<Vehiculo>> {
    const { page = 1, limit = 10, search } = queryVehiculoDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.vehiculoRepository
      .createQueryBuilder('v')
      .where('v.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(v.nombre) LIKE LOWER(:search) OR LOWER(v.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('v.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Vehiculo> {
    const vehiculo = await this.vehiculoRepository.findOne({
      where: { id, visible: true },
    });

    if (!vehiculo) {
      throw new NotFoundException(`Vehículo con ID ${id} no encontrado`);
    }

    return vehiculo;
  }

  async update(
    id: string,
    updateVehiculoDto: UpdateVehiculoDto,
  ): Promise<Vehiculo> {
    const vehiculo = await this.findOne(id);

    // Validar unicidad de nombre si se está actualizando
    if (
      updateVehiculoDto.nombre &&
      updateVehiculoDto.nombre !== vehiculo.nombre
    ) {
      const existingByName = await this.vehiculoRepository.findOne({
        where: { nombre: updateVehiculoDto.nombre, visible: true },
      });

      if (existingByName) {
        throw new ConflictException(
          `Ya existe un vehículo activo con el nombre ${updateVehiculoDto.nombre}`,
        );
      }
    }

    // Validar unicidad de código si se está actualizando
    if (
      updateVehiculoDto.codigo &&
      updateVehiculoDto.codigo !== vehiculo.codigo
    ) {
      const existingByCodigo = await this.vehiculoRepository.findOne({
        where: { codigo: updateVehiculoDto.codigo, visible: true },
      });

      if (existingByCodigo) {
        throw new ConflictException(
          `Ya existe un vehículo activo con el código ${updateVehiculoDto.codigo}`,
        );
      }
    }

    Object.assign(vehiculo, updateVehiculoDto);
    return await this.vehiculoRepository.save(vehiculo);
  }

  async delete(id: string): Promise<boolean> {
    const vehiculo = await this.findOne(id);
    vehiculo.visible = false;
    const result = await this.vehiculoRepository.save(vehiculo);
    return !!result;
  }
}
