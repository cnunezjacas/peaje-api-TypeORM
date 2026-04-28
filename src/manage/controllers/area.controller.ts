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
import { AreaService } from '../services/area.service';
import { CreateAreaDto, UpdateAreaDto, QueryAreaDto } from '../dtos/area.dto';

@ApiTags('areas')
@UseGuards(JwtAuthGuard)
@Controller('areas')
export class AreaController {
  constructor(private readonly areaService: AreaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva área' })
  create(@Body() createAreaDto: CreateAreaDto) {
    return this.areaService.create(createAreaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las áreas (paginado)' })
  findAll(@Query() query: QueryAreaDto) {
    return this.areaService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un área por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.areaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un área por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateAreaDto: UpdateAreaDto,
  ) {
    return this.areaService.update(id, updateAreaDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un área por ID (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.areaService.remove(id);
  }
}
