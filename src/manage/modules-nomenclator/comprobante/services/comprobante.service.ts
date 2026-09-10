import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comprobante } from '../entities/comprobante.entity';
import { CreateComprobanteDto } from '../dtos/create-comprobante.dto';
import { UpdateComprobanteDto } from '../dtos/update-comprobante.dto';
import { QueryComprobanteDto } from '../dtos/query-comprobante.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class ComprobanteService {
  constructor(
    @InjectRepository(Comprobante)
    private readonly comprobanteRepository: Repository<Comprobante>,
  ) {}

  async create(
    createComprobanteDto: CreateComprobanteDto,
  ): Promise<Comprobante> {
    // Buscar comprobante activo con el mismo código
    const existingByCodigo = await this.comprobanteRepository.findOne({
      where: { codigo: createComprobanteDto.codigo, visible: true },
      relations: ['moneda'],
    });

    if (existingByCodigo) {
      throw new ConflictException(
        `Ya existe un comprobante activo con el código ${createComprobanteDto.codigo}`,
      );
    }

    // Buscar si existe un comprobante eliminado con ese nombre (para reactivarlo)
    const deletedComprobante = await this.comprobanteRepository.findOne({
      where: { codigo: createComprobanteDto.codigo, visible: false },
    });

    if (deletedComprobante) {
      // Reactivar el comprobante eliminado con los nuevos datos
      deletedComprobante.nombre = createComprobanteDto.nombre;
      deletedComprobante.nomenclador = createComprobanteDto.nomenclador;
      deletedComprobante.valor = createComprobanteDto.valor;
      deletedComprobante.moneda_id = createComprobanteDto.moneda_id;
      deletedComprobante.visible = true;
      return await this.comprobanteRepository.save(deletedComprobante);
    }

    const comprobante = this.comprobanteRepository.create(createComprobanteDto);
    return await this.comprobanteRepository.save(comprobante);
  }

  async findAll(
    queryComprobanteDto: QueryComprobanteDto,
  ): Promise<PaginatedResultInterface<Comprobante>> {
    const { page = 1, limit = 10, search, moneda_id } = queryComprobanteDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.comprobanteRepository
      .createQueryBuilder('c')
      .leftJoinAndSelect('c.moneda', 'moneda')
      .where('c.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(c.nombre) LIKE LOWER(:search) OR LOWER(c.codigo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    if (moneda_id) {
      queryBuilder.andWhere('c.moneda_id = :moneda_id', { moneda_id });
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('c.nombre', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<Comprobante> {
    const comprobante = await this.comprobanteRepository.findOne({
      where: { id, visible: true },
      relations: ['moneda'],
    });

    if (!comprobante) {
      throw new NotFoundException(`Comprobante con ID ${id} no encontrado`);
    }

    return comprobante;
  }

  async update(
    id: string,
    updateComprobanteDto: UpdateComprobanteDto,
  ): Promise<Comprobante> {
    const comprobante = await this.findOne(id);

    // Validar unicidad de código si se está actualizando
    if (
      updateComprobanteDto.codigo &&
      updateComprobanteDto.codigo !== comprobante.codigo
    ) {
      const existingByCodigo = await this.comprobanteRepository.findOne({
        where: { codigo: updateComprobanteDto.codigo, visible: true },
      });

      if (existingByCodigo) {
        throw new ConflictException(
          `Ya existe un comprobante activo con el código ${updateComprobanteDto.codigo}`,
        );
      }
    }

    Object.assign(comprobante, updateComprobanteDto);
    return await this.comprobanteRepository.save(comprobante);
  }

  async delete(id: string): Promise<boolean> {
    const comprobante = await this.findOne(id);
    comprobante.visible = false;
    const result = await this.comprobanteRepository.save(comprobante);
    return !!result;
  }

  async findByMoneda(moneda_id: string): Promise<Comprobante[]> {
    return this.comprobanteRepository.find({
      where: { moneda_id, visible: true },
      relations: ['moneda'],
      order: { nombre: 'ASC' },
    });
  }
}
