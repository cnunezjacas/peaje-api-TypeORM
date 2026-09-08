import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FormasDePago } from '../entities/formas-pago.entity';
import { CreateFormasDePagoDto } from '../dtos/create-formas-pago.dto';
import { UpdateFormasDePagoDto } from '../dtos/update-formas-pago.dto';
import { QueryFormasDePagoDto } from '../dtos/query-formas-pago.dto';
import { PaginatedResultInterface } from 'src/manage/interface/paginated-result.interface';

@Injectable()
export class FormasDePagoService {
  constructor(
    @InjectRepository(FormasDePago)
    private readonly formasPagoRepository: Repository<FormasDePago>,
  ) {}

  async create(
    createFormasDePagoDto: CreateFormasDePagoDto,
  ): Promise<FormasDePago> {
    // Buscar forma de pago activa con la misma descripción
    const existingByDescripcion = await this.formasPagoRepository.findOne({
      where: { descripcion: createFormasDePagoDto.descripcion, visible: true },
    });

    if (existingByDescripcion) {
      throw new ConflictException(
        `Ya existe una forma de pago activa con la descripción ${createFormasDePagoDto.descripcion}`,
      );
    }

    // Buscar si existe una forma de pago eliminada con esa descripción (para reactivarla)
    const deletedFormaPago = await this.formasPagoRepository.findOne({
      where: { descripcion: createFormasDePagoDto.descripcion, visible: false },
    });

    if (deletedFormaPago) {
      // Reactivar la forma de pago eliminada con los nuevos datos
      deletedFormaPago.nomenclador = createFormasDePagoDto.nomenclador;
      deletedFormaPago.detalles = createFormasDePagoDto.detalles ?? null;
      deletedFormaPago.visible = true;
      return await this.formasPagoRepository.save(deletedFormaPago);
    }

    const formaPago = this.formasPagoRepository.create(createFormasDePagoDto);
    return await this.formasPagoRepository.save(formaPago);
  }

  async findAll(
    queryFormasDePagoDto: QueryFormasDePagoDto,
  ): Promise<PaginatedResultInterface<FormasDePago>> {
    const { page = 1, limit = 10, search } = queryFormasDePagoDto;
    const skip = (page - 1) * limit;

    const queryBuilder = this.formasPagoRepository
      .createQueryBuilder('fp')
      .where('fp.visible = :visible', { visible: true });

    if (search) {
      queryBuilder.andWhere(
        '(LOWER(fp.descripcion) LIKE LOWER(:search) OR CAST(fp.nomenclador AS TEXT) LIKE :search)',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await queryBuilder
      .skip(skip)
      .take(limit)
      .orderBy('fp.descripcion', 'ASC')
      .getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string): Promise<FormasDePago> {
    const formaPago = await this.formasPagoRepository.findOne({
      where: { id, visible: true },
    });

    if (!formaPago) {
      throw new NotFoundException(`Forma de pago con ID ${id} no encontrada`);
    }

    return formaPago;
  }

  async update(
    id: string,
    updateFormasDePagoDto: UpdateFormasDePagoDto,
  ): Promise<FormasDePago> {
    const formaPago = await this.findOne(id);

    // Validar unicidad de descripción si se está actualizando
    if (
      updateFormasDePagoDto.descripcion &&
      updateFormasDePagoDto.descripcion !== formaPago.descripcion
    ) {
      const existingByDescripcion = await this.formasPagoRepository.findOne({
        where: {
          descripcion: updateFormasDePagoDto.descripcion,
          visible: true,
        },
      });

      if (existingByDescripcion) {
        throw new ConflictException(
          `Ya existe una forma de pago activa con la descripción ${updateFormasDePagoDto.descripcion}`,
        );
      }
    }

    Object.assign(formaPago, updateFormasDePagoDto);
    return await this.formasPagoRepository.save(formaPago);
  }

  async delete(id: string): Promise<boolean> {
    const formaPago = await this.findOne(id);
    formaPago.visible = false;
    const result = await this.formasPagoRepository.save(formaPago);
    return !!result;
  }
}
