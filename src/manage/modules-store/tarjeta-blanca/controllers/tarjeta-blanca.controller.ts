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
import { TarjetaBlancaService } from '../services/tarjeta-blanca.service';
import { CreateTarjetaBlancaDto } from '../dtos/create-tarjeta-blanca.dto';
import { UpdateTarjetaBlancaDto } from '../dtos/update-tarjeta-blanca.dto';
import { QueryTarjetaBlancaDto } from '../dtos/query-tarjeta-blanca.dto';

@ApiTags('tarjetas-blancas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('tarjetas-blancas')
export class TarjetaBlancaController {
  constructor(private readonly tarjetaBlancaService: TarjetaBlancaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva tarjeta blanca' })
  create(@Body() createTarjetaBlancaDto: CreateTarjetaBlancaDto) {
    return this.tarjetaBlancaService.create(createTarjetaBlancaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las tarjetas blancas (paginado)' })
  findAll(@Query() queryDto: QueryTarjetaBlancaDto) {
    return this.tarjetaBlancaService.findAll(queryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una tarjeta blanca por ID' })
  findOne(@Param('id') id: string) {
    return this.tarjetaBlancaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una tarjeta blanca' })
  update(@Param('id') id: string, @Body() updateDto: UpdateTarjetaBlancaDto) {
    return this.tarjetaBlancaService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una tarjeta blanca' })
  delete(@Param('id') id: string) {
    return this.tarjetaBlancaService.delete(id);
  }
}
