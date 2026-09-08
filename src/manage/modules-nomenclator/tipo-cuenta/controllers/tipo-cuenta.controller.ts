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
import { TipoCuentaService } from '../services/tipo-cuenta.service';
import { CreateTipoCuentaDto } from '../dtos/create-tipo-cuenta.dto';
import { UpdateTipoCuentaDto } from '../dtos/update-tipo-cuenta.dto';
import { QueryTipoCuentaDto } from '../dtos/query-tipo-cuenta.dto';

@ApiTags('tipos-cuenta')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('tipos-cuenta')
export class TipoCuentaController {
  constructor(private readonly tipoCuentaService: TipoCuentaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo tipo de cuenta' })
  create(@Body() createTipoCuentaDto: CreateTipoCuentaDto) {
    return this.tipoCuentaService.create(createTipoCuentaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los tipos de cuenta (paginado)' })
  findAll(@Query() queryTipoCuentaDto: QueryTipoCuentaDto) {
    return this.tipoCuentaService.findAll(queryTipoCuentaDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un tipo de cuenta por ID' })
  findOne(@Param('id') id: string) {
    return this.tipoCuentaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un tipo de cuenta' })
  update(
    @Param('id') id: string,
    @Body() updateTipoCuentaDto: UpdateTipoCuentaDto,
  ) {
    return this.tipoCuentaService.update(id, updateTipoCuentaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un tipo de cuenta' })
  delete(@Param('id') id: string) {
    return this.tipoCuentaService.delete(id);
  }
}
