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
import { VehiculoService } from '../services/vehiculo.service';
import { CreateVehiculoDto } from '../dtos/create-vehiculo.dto';
import { UpdateVehiculoDto } from '../dtos/update-vehiculo.dto';
import { QueryVehiculoDto } from '../dtos/query-vehiculo.dto';

@ApiTags('vehiculos')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('vehiculos')
export class VehiculoController {
  constructor(private readonly vehiculoService: VehiculoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo vehículo' })
  create(@Body() createVehiculoDto: CreateVehiculoDto) {
    return this.vehiculoService.create(createVehiculoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los vehículos (paginado)' })
  findAll(@Query() queryVehiculoDto: QueryVehiculoDto) {
    return this.vehiculoService.findAll(queryVehiculoDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un vehículo por ID' })
  findOne(@Param('id') id: string) {
    return this.vehiculoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un vehículo' })
  update(
    @Param('id') id: string,
    @Body() updateVehiculoDto: UpdateVehiculoDto,
  ) {
    return this.vehiculoService.update(id, updateVehiculoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un vehículo' })
  delete(@Param('id') id: string) {
    return this.vehiculoService.delete(id);
  }
}
