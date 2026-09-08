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
import { ApiTags, ApiOperation /* , ApiBearerAuth  */ } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { MonedaService } from '../services/moneda.service';
import { CreateMonedaDto } from '../dtos/create-moneda.dto';
import { UpdateMonedaDto } from '../dtos/update-moneda.dto';
import { QueryMonedaDto } from '../dtos/query-moneda.dto';

@ApiTags('monedas')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('monedas')
export class MonedaController {
  constructor(private readonly monedaService: MonedaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva moneda' })
  create(@Body() createMonedaDto: CreateMonedaDto) {
    return this.monedaService.create(createMonedaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las monedas (paginado)' })
  findAll(@Query() queryMonedaDto: QueryMonedaDto) {
    return this.monedaService.findAll(queryMonedaDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una moneda por ID' })
  findOne(@Param('id') id: string) {
    return this.monedaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una moneda' })
  update(@Param('id') id: string, @Body() updateMonedaDto: UpdateMonedaDto) {
    return this.monedaService.update(id, updateMonedaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una moneda' })
  delete(@Param('id') id: string) {
    return this.monedaService.delete(id);
  }
}
