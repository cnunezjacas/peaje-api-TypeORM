import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Banco } from '../entities/banco.entity';
import { CreateBancoDto } from '../dtos/create-banco.dto';
import { UpdateBancoDto } from '../dtos/update-banco.dto';
import { QueryBancoDto } from '../dtos/query-banco.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class BancoService {
  constructor(
    @InjectRepository(Banco)
    private readonly bancoRepository: Repository<Banco>,
  ) {}

  async create(createBancoDto: CreateBancoDto): Promise<Banco> {
    // Buscar banco activo con el mismo nombre
    const existingByName = await this.bancoRepository.findOne({
      where: { nombre: createBancoDto.nombre, visible: true },
    });

    if (existingByName) {
      throw new ConflictException(
        `Ya existe un banco activo con el nombre ${createBancoDto.nombre}`,
      );
    }

    // Buscar banco activo con el mismo código
    const existingByCodigo = await this.bancoRepository.findOne({
      where: { codigo: createBancoDto.codigo, visible: true },
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe un banco activo con el código ${createBancoDto.codigo}`,
      );
    }

    // Buscar si existe un banco eliminado con ese nombre (para reactivarlo)
    const deletedBanco = await this.bancoRepository.findOne({
      where: { nombre: createBancoDto.nombre, visible: false },
    });

    if (deletedBanco) {
      // Reactivar el banco eliminado con los nuevos datos
      deletedBanco.codigo = createBancoDto.codigo;
      deletedBanco.detalles = createBancoDto.detalles ?? null;
      deletedBanco.visible = true;
      return await this.bancoRepository.save(deletedBanco);
    }

    const banco = this.bancoRepository.create(createBancoDto);
    return await this.bancoRepository.save(banco);
  }

  async findAll(
    queryBancoDto: QueryBancoDto,
  ): Promise<PaginatedResultInterface<Banco>> {
    const { page = 1, limit = 10, search } = queryBancoDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.bancoRepository
      .createQueryBuilder('b')
      .where('b.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(b.nombre) LIKE LOWER(:search) OR LOWER(b.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('b.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Banco> {
    const banco = await this.bancoRepository.findOne({
      where: { id, visible: true },
    });

    if (!banco) {
      throw new NotFoundException(`Banco con ID ${id} no encontrado`);
    }

    return banco;
  }

  async update(id: string, updateBancoDto: UpdateBancoDto): Promise<Banco> {
    const banco = await this.findOne(id);

    // Validar unicidad de nombre si se está actualizando
    if (updateBancoDto.nombre && updateBancoDto.nombre !== banco.nombre) {
      const existingByName = await this.bancoRepository.findOne({
        where: { nombre: updateBancoDto.nombre, visible: true },
      });

      if (existingByName) {
        throw new ConflictException(
          `Ya existe un banco activo con el nombre ${updateBancoDto.nombre}`,
        );
      }
    }

    // Validar unicidad de código si se está actualizando
    if (updateBancoDto.codigo && updateBancoDto.codigo !== banco.codigo) {
      const existingByCodigo = await this.bancoRepository.findOne({
        where: { codigo: updateBancoDto.codigo, visible: true },
      });

      if (existingByCodigo) {
        throw new ConflictException(
          `Ya existe un banco activo con el código ${updateBancoDto.codigo}`,
        );
      }
    }

    Object.assign(banco, updateBancoDto);
    return await this.bancoRepository.save(banco);
  }

  async delete(id: string): Promise<boolean> {
    const banco = await this.findOne(id);
    banco.visible = false;
    const result = await this.bancoRepository.save(banco);
    return !!result;
  }
}
