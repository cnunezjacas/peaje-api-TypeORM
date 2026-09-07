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
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { ProvinciaService } from '../services/provincia.service';
import { Provincia } from '../entities/provincia.entity';
import { CreateProvinciaDto } from '../dtos/create-provincia.dto';
/* import { UpdateProvinciaDto } from '../dtos/update-provincia.dto'; */
import { QueryProvinciaDto } from '../dtos/query-provincia.dto';

@ApiTags('provincias')
@UseGuards(JwtAuthGuard)
@Controller('provincias')
export class ProvinciaController {
  constructor(private readonly provinciaService: ProvinciaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva provincia' })
  async create(@Body() createProvinciaDto: CreateProvinciaDto) {
    return await this.provinciaService.create(createProvinciaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las provincias (paginado)' })
  async findAll(@Query() queryProvinciaDto: QueryProvinciaDto) {
    return await this.provinciaService.findAll(queryProvinciaDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.provinciaService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() data: Partial<Provincia>) {
    return await this.provinciaService.update(id, data);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return await this.provinciaService.delete(id);
  }
}
