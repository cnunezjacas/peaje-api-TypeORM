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
import { MunicipioService } from '../services/municipio.service';
import { CreateMunicipioDto } from '../dtos/create-municipio.dto';
import { UpdateMunicipioDto } from '../dtos/update-municipio.dto';
import { QueryMunicipioDto } from '../dtos/query-municipio.dto';

@ApiTags('municipios')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('municipios')
export class MunicipioController {
  constructor(private readonly municipioService: MunicipioService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo municipio' })
  async create(@Body() createMunicipioDto: CreateMunicipioDto) {
    return await this.municipioService.create(createMunicipioDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los municipios (paginado)' })
  async findAll(@Query() queryMunicipioDto: QueryMunicipioDto) {
    return await this.municipioService.findAll(queryMunicipioDto);
  }

  @Get('provincia/:provincia_id')
  @ApiOperation({ summary: 'Listar municipios por provincia' })
  async findByProvincia(@Param('provincia_id') provincia_id: string) {
    return await this.municipioService.findByProvincia(provincia_id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un municipio por ID' })
  async findOne(@Param('id') id: string) {
    return await this.municipioService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un municipio' })
  async update(
    @Param('id') id: string,
    @Body() updateMunicipioDto: UpdateMunicipioDto,
  ) {
    return await this.municipioService.update(id, updateMunicipioDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un municipio' })
  async delete(@Param('id') id: string) {
    return await this.municipioService.delete(id);
  }
}
