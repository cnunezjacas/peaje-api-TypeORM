import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Terminal } from '../entities/terminal.entity';
import { CreateTerminalDto, UpdateTerminalDto } from '../dtos/terminal.dto';

@Injectable()
export class TerminalService {
  constructor(
    @InjectRepository(Terminal)
    private readonly terminalRepository: Repository<Terminal>,
  ) {}

  async create(createDto: CreateTerminalDto): Promise<Terminal> {
    const existing = await this.terminalRepository.findOneBy({
      no_terminal: createDto.no_terminal,
    });
    if (existing) {
      throw new ConflictException(
        `Ya existe un terminal con el número "${createDto.no_terminal}"`,
      );
    }
    const terminal = this.terminalRepository.create(createDto);
    return await this.terminalRepository.save(terminal);
  }

  async findAll(puntoVentaId?: string): Promise<Terminal[]> {
    const where: Record<string, unknown> = { visible: true };
    if (puntoVentaId) where.punto_venta_id = puntoVentaId;
    return await this.terminalRepository.find({
      where,
      relations: ['puntoVenta'],
    });
  }

  async findOne(id: string): Promise<Terminal> {
    const terminal = await this.terminalRepository.findOne({
      where: { id },
      relations: ['puntoVenta'],
    });
    if (!terminal) {
      throw new NotFoundException(`Terminal con ID "${id}" no encontrado`);
    }
    return terminal;
  }

  async update(id: string, updateDto: UpdateTerminalDto): Promise<Terminal> {
    const terminal = await this.findOne(id);
    Object.assign(terminal, updateDto);
    return await this.terminalRepository.save(terminal);
  }

  async remove(id: string): Promise<void> {
    const terminal = await this.findOne(id);
    terminal.visible = false;
    await this.terminalRepository.save(terminal);
  }
}
