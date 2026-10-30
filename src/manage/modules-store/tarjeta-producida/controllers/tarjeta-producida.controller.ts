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
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { TarjetaProducidaService } from '../services/tarjeta-producida.service';
import { CreateTarjetaProducidaDto } from '../dtos/create-tarjeta-producida.dto';
import { UpdateTarjetaProducidaDto } from '../dtos/update-tarjeta-producida.dto';
import { QueryTarjetaProducidaDto } from '../dtos/query-tarjeta-producida.dto';

@ApiTags('tarjetas-producidas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tarjetas-producidas')
export class TarjetaProducidaController {
  constructor(
    private readonly tarjetaProducidaService: TarjetaProducidaService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva tarjeta producida' })
  create(@Body() createDto: CreateTarjetaProducidaDto) {
    return this.tarjetaProducidaService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las tarjetas producidas (paginado)' })
  findAll(@Query() queryDto: QueryTarjetaProducidaDto) {
    return this.tarjetaProducidaService.findAll(queryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una tarjeta producida por ID' })
  findOne(@Param('id') id: string) {
    return this.tarjetaProducidaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una tarjeta producida' })
  update(
    @Param('id') id: string,
    @Body() updateDto: UpdateTarjetaProducidaDto,
  ) {
    return this.tarjetaProducidaService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una tarjeta producida' })
  delete(@Param('id') id: string) {
    return this.tarjetaProducidaService.delete(id);
  }
}
