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
import { ComprobanteService } from '../services/comprobante.service';
import { CreateComprobanteDto } from '../dtos/create-comprobante.dto';
import { UpdateComprobanteDto } from '../dtos/update-comprobante.dto';
import { QueryComprobanteDto } from '../dtos/query-comprobante.dto';

@ApiTags('comprobantes')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('comprobantes')
export class ComprobanteController {
  constructor(private readonly comprobanteService: ComprobanteService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo comprobante' })
  create(@Body() createComprobanteDto: CreateComprobanteDto) {
    return this.comprobanteService.create(createComprobanteDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los comprobantes (paginado)' })
  findAll(@Query() queryComprobanteDto: QueryComprobanteDto) {
    return this.comprobanteService.findAll(queryComprobanteDto);
  }

  @Get('moneda/:moneda_id')
  @ApiOperation({ summary: 'Listar comprobantes por moneda' })
  findByMoneda(@Param('moneda_id') moneda_id: string) {
    return this.comprobanteService.findByMoneda(moneda_id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un comprobante por ID' })
  findOne(@Param('id') id: string) {
    return this.comprobanteService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un comprobante' })
  update(
    @Param('id') id: string,
    @Body() updateComprobanteDto: UpdateComprobanteDto,
  ) {
    return this.comprobanteService.update(id, updateComprobanteDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un comprobante' })
  delete(@Param('id') id: string) {
    return this.comprobanteService.delete(id);
  }
}
