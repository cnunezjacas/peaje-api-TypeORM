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
  ParseUUIDPipe,
} from '@nestjs/common';
import { ApiTags, ApiOperation /*, ApiBearerAuth*/ } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { RecepcionTarjetaBlancaService } from '../services/recepcion-tarjeta-blanca.service';
import { CreateRecepcionTarjetaBlancaDto } from '../dtos/create-recepcion-tarjeta-blanca.dto';
import { UpdateRecepcionTarjetaBlancaDto } from '../dtos/update-recepcion-tarjeta-blanca.dto';
import { QueryRecepcionTarjetaBlancaDto } from '../dtos/query-recepcion-tarjeta-blanca.dto';

@ApiTags('recepciones-tarjeta-blanca')
//@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('recepciones-tarjeta-blanca')
export class RecepcionTarjetaBlancaController {
  constructor(private readonly service: RecepcionTarjetaBlancaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva recepción de tarjeta blanca' })
  create(@Body() dto: CreateRecepcionTarjetaBlancaDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar recepciones de tarjeta blanca (paginado)' })
  findAll(@Query() queryDto: QueryRecepcionTarjetaBlancaDto) {
    return this.service.findAll(queryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una recepción por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una recepción' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateRecepcionTarjetaBlancaDto,
  ) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una recepción' })
  delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.service.delete(id);
  }
}
