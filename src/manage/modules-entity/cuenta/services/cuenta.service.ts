import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cuenta } from '../entities/cuenta.entity';
import { CreateCuentaDto } from '../dtos/create-cuenta.dto';
import { UpdateCuentaDto } from '../dtos/update-cuenta.dto';
import { QueryCuentaDto } from '../dtos/query-cuenta.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class CuentaService {
  constructor(
    @InjectRepository(Cuenta)
    private readonly cuentaRepository: Repository<Cuenta>,
  ) {}

  async create(createCuentaDto: CreateCuentaDto): Promise<Cuenta> {
    // Validar unicidad compuesta (numero + banco) entre activos
    const existingActive = await this.cuentaRepository.findOne({
      where: {
        numero: createCuentaDto.numero,
        banco_id: createCuentaDto.banco_id,
        visible: true,
      },
    });

    if (existingActive) {
      throw new ConflictException(
        `Ya existe una cuenta activa con el número ${createCuentaDto.numero} en este banco`,
      );
    }

    // Buscar si existe una cuenta eliminada con ese número y banco (para reactivarla)
    const deletedCuenta = await this.cuentaRepository.findOne({
      where: {
        numero: createCuentaDto.numero,
        banco_id: createCuentaDto.banco_id,
        visible: false,
      },
    });

    if (deletedCuenta) {
      // Reactivar la cuenta eliminada con los nuevos datos
      deletedCuenta.titular = createCuentaDto.titular;
      deletedCuenta.tipo_id = createCuentaDto.tipo_id;
      deletedCuenta.visible = true;
      return await this.cuentaRepository.save(deletedCuenta);
    }

    // Crear nueva cuenta
    const cuenta = this.cuentaRepository.create(createCuentaDto);
    return await this.cuentaRepository.save(cuenta);
  }

  async findAll(
    queryDto: QueryCuentaDto,
  ): Promise<PaginatedResultInterface<Cuenta>> {
    const { page = 1, limit = 10, search, banco_id, tipo_id } = queryDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.cuentaRepository
      .createQueryBuilder('c')
      .leftJoinAndSelect('c.banco', 'banco')
      .leftJoinAndSelect('c.tipo', 'tipo')
      .where('c.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(c.numero) LIKE LOWER(:search) OR LOWER(c.titular) LIKE LOWER(:search) OR LOWER(banco.nombre) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (banco_id) {
      queryBuilder.andWhere('c.banco_id = :banco_id', { banco_id });
    }

    if (tipo_id) {
      queryBuilder.andWhere('c.tipo_id = :tipo_id', { tipo_id });
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('banco.nombre', 'ASC')
      .addOrderBy('c.numero', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Cuenta> {
    const cuenta = await this.cuentaRepository.findOne({
      where: { id, visible: true },
      relations: ['banco', 'tipo'],
    });

    if (!cuenta) {
      throw new NotFoundException(`Cuenta con ID ${id} no encontrada`);
    }

    return cuenta;
  }

  async update(id: string, updateDto: UpdateCuentaDto): Promise<Cuenta> {
    const cuenta = await this.findOne(id);

    // Si se actualiza numero o banco_id, validar unicidad compuesta
    const nuevoNumero = updateDto.numero ?? cuenta.numero;
    const nuevoBancoId = updateDto.banco_id ?? cuenta.banco_id;

    if (updateDto.numero !== undefined || updateDto.banco_id !== undefined) {
      if (nuevoNumero !== cuenta.numero || nuevoBancoId !== cuenta.banco_id) {
        const existing = await this.cuentaRepository.findOne({
          where: {
            numero: nuevoNumero,
            banco_id: nuevoBancoId,
            visible: true,
          },
        });

        if (existing && existing.id !== id) {
          throw new ConflictException(
            `Ya existe una cuenta activa con el número ${nuevoNumero} en ese banco`,
          );
        }
      }
    }

    // Asignar campos individuales
    if (updateDto.numero !== undefined) cuenta.numero = updateDto.numero;
    if (updateDto.titular !== undefined) cuenta.titular = updateDto.titular;
    if (updateDto.tipo_id !== undefined) cuenta.tipo_id = updateDto.tipo_id;
    if (updateDto.banco_id !== undefined) cuenta.banco_id = updateDto.banco_id;

    await this.cuentaRepository.save(cuenta);
    return this.findOne(id);
  }

  async delete(id: string): Promise<boolean> {
    const cuenta = await this.findOne(id);
    cuenta.visible = false;
    const result = await this.cuentaRepository.save(cuenta);
    return !!result;
  }
}
