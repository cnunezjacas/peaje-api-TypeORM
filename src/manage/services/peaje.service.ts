import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Peaje } from '../entities/peaje.entity';
import { CreatePeajeDto, UpdatePeajeDto } from '../dtos/peaje.dto';

@Injectable()
export class PeajeService {
  constructor(
    @InjectRepository(Peaje)
    private readonly peajeRepository: Repository<Peaje>,
  ) {}

  async create(createPeajeDto: CreatePeajeDto): Promise<Peaje> {
    const existing = await this.peajeRepository.findOneBy({
      nombre: createPeajeDto.nombre,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un peaje con el nombre "${createPeajeDto.nombre}"`,
      );
    }
    const peaje = this.peajeRepository.create(createPeajeDto);
    return await this.peajeRepository.save(peaje);
  }

  async findAll(): Promise<Peaje[]> {
    return await this.peajeRepository.find({ where: { visible: true } });
  }

  async findOne(id: string): Promise<Peaje> {
    const peaje = await this.peajeRepository.findOneBy({ id });
    if (!peaje) {
      throw new NotFoundException(`Peaje con ID "${id}" no encontrado`);
    }
    return peaje;
  }

  async update(id: string, updatePeajeDto: UpdatePeajeDto): Promise<Peaje> {
    const peaje = await this.findOne(id);
    Object.assign(peaje, updatePeajeDto);
    return await this.peajeRepository.save(peaje);
  }

  async remove(id: string): Promise<void> {
    const peaje = await this.findOne(id);
    peaje.visible = false;
    await this.peajeRepository.save(peaje);
  }
}
