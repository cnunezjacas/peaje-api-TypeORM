import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cliente } from '../entities/cliente.entity';
import {
  CreateClienteDto,
  UpdateClienteDto,
  QueryClienteDto,
  PaginatedResult,
} from '../dtos/cliente.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  async create(createClienteDto: CreateClienteDto): Promise<Cliente> {
    const existing = await this.clienteRepository.findOneBy({
      codigo: createClienteDto.codigo,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un cliente con el código "${createClienteDto.codigo}"`,
      );
    }
    const cliente = this.clienteRepository.create(createClienteDto);
    return await this.clienteRepository.save(cliente);
  }

  async findAll(query: QueryClienteDto): Promise<PaginatedResult<Cliente>> {
    const { page = 1, limit = 10, search } = query;
    const skip = (page - 1) * limit;

    const qb = this.clienteRepository
      .createQueryBuilder('c')
      .where('c.visible = :visible', { visible: true });

    if (search) {
      qb.andWhere(
        '(LOWER(c.nombre) LIKE LOWER(:search) OR LOWER(c.siglas) LIKE LOWER(:search) OR LOWER(c.organismo) LIKE LOWER(:search))',
        { search: `%${search}%` },
      );
    }

    const [data, total] = await qb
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

  async findOne(id: string): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOneBy({ id });
    if (!cliente) {
      throw new NotFoundException(`Cliente con ID "${id}" no encontrado`);
    }
    return cliente;
  }

  async update(
    id: string,
    updateClienteDto: UpdateClienteDto,
  ): Promise<Cliente> {
    const cliente = await this.findOne(id);
    Object.assign(cliente, updateClienteDto);
    return await this.clienteRepository.save(cliente);
  }

  async remove(id: string): Promise<void> {
    const cliente = await this.findOne(id);
    cliente.visible = false;
    await this.clienteRepository.save(cliente);
  }
}
