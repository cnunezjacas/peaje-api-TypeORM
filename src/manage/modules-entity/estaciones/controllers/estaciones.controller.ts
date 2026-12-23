import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  /*   ApiBearerAuth, */
  ApiParam,
} from '@nestjs/swagger';
import { EstacionesService } from '../services/estaciones.service';
import { CreateEstacionesDto } from '../dtos/create-estaciones.dto';
import { UpdateEstacionesDto } from '../dtos/update-estaciones.dto';
import { QueryEstacionesDto } from '../dtos/query-estaciones.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@ApiTags('Estaciones')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('estaciones')
export class EstacionesController {
  constructor(private readonly estacionesService: EstacionesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Crear una nueva estación' })
  @ApiResponse({ status: 201, description: 'Estación creada exitosamente' })
  @ApiResponse({ status: 409, description: 'El código ya está en uso' })
  async create(@Body() dto: CreateEstacionesDto) {
    return this.estacionesService.create(dto);
  }

  @Get()
  @ApiOperation({
    summary: 'Obtener todas las estaciones (paginado con búsqueda)',
  })
  @ApiResponse({ status: 200, description: 'Lista de estaciones' })
  async findAll(@Query() query: QueryEstacionesDto) {
    return this.estacionesService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una estación por ID' })
  @ApiParam({ name: 'id', description: 'UUID de la estación' })
  @ApiResponse({ status: 200, description: 'Estación encontrada' })
  @ApiResponse({ status: 404, description: 'Estación no encontrada' })
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.estacionesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una estación' })
  @ApiParam({ name: 'id', description: 'UUID de la estación' })
  @ApiResponse({ status: 200, description: 'Estación actualizada' })
  @ApiResponse({ status: 404, description: 'Estación no encontrada' })
  @ApiResponse({ status: 409, description: 'El código ya está en uso' })
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateEstacionesDto,
  ) {
    return this.estacionesService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Eliminar una estación (soft delete)' })
  @ApiParam({ name: 'id', description: 'UUID de la estación' })
  @ApiResponse({ status: 200, description: 'Estación eliminada (soft delete)' })
  @ApiResponse({ status: 404, description: 'Estación no encontrada' })
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.estacionesService.remove(id);
  }
}
