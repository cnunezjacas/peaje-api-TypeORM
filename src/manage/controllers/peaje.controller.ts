import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PeajeService } from '../services/peaje.service';
import { CreatePeajeDto, UpdatePeajeDto } from '../dtos/peaje.dto';

@ApiTags('peajes')
@UseGuards(JwtAuthGuard)
@Controller('peajes')
export class PeajeController {
  constructor(private readonly peajeService: PeajeService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo peaje' })
  create(@Body() createPeajeDto: CreatePeajeDto) {
    return this.peajeService.create(createPeajeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los peajes' })
  findAll() {
    return this.peajeService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un peaje por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.peajeService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un peaje por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updatePeajeDto: UpdatePeajeDto,
  ) {
    return this.peajeService.update(id, updatePeajeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un peaje por ID' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.peajeService.remove(id);
  }
}
