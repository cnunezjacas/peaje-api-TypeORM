import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation /* , ApiBearerAuth */ } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { ExentoService } from '../services/exento.service';
import { CreateExentoDto } from '../dtos/create-exento.dto';
import { UpdateExentoDto } from '../dtos/update-exento.dto';
import { QueryExentoDto } from '../dtos/query-exento.dto';

@ApiTags('exentos')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('exentos')
export class ExentoController {
  constructor(private readonly exentoService: ExentoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo exento' })
  create(@Body() createExentoDto: CreateExentoDto) {
    return this.exentoService.create(createExentoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los exentos (paginado)' })
  findAll(@Query() queryExentoDto: QueryExentoDto) {
    return this.exentoService.findAll(queryExentoDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un exento por ID' })
  findOne(@Param('id') id: string) {
    return this.exentoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un exento' })
  update(@Param('id') id: string, @Body() updateExentoDto: UpdateExentoDto) {
    return this.exentoService.update(id, updateExentoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un exento' })
  delete(@Param('id') id: string) {
    return this.exentoService.delete(id);
  }
}
