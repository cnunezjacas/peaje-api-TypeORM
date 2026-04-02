import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { PuntoVentaService } from '../services/punto-venta.service';
import {
  CreatePuntoVentaDto,
  UpdatePuntoVentaDto,
  QueryPuntoVentaDto,
} from '../dtos/punto-venta.dto';

@ApiTags('puntos-venta')
@UseGuards(JwtAuthGuard)
@Controller('puntos-venta')
export class PuntoVentaController {
  constructor(private readonly puntoVentaService: PuntoVentaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo punto de venta' })
  create(@Body() createDto: CreatePuntoVentaDto) {
    return this.puntoVentaService.create(createDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar puntos de venta con paginación y filtros',
    description:
      'Soporta paginación (?page=1&limit=10), filtrado por peaje (?peaje_id=uuid) y búsqueda de texto (?search=texto)',
  })
  findAll(@Query() query: QueryPuntoVentaDto) {
    return this.puntoVentaService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un punto de venta por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.puntoVentaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un punto de venta por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: UpdatePuntoVentaDto,
  ) {
    return this.puntoVentaService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un punto de venta por ID' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.puntoVentaService.remove(id);
  }
}
