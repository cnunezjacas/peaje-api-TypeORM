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
import { OrganismoService } from '../services/organismo.service';
import { CreateOrganismoDto } from '../dtos/create-organismo.dto';
import { UpdateOrganismoDto } from '../dtos/update-organismo.dto';
import { QueryOrganismoDto } from '../dtos/query-organismo.dto';

@ApiTags('organismos')
/*@ApiBearerAuth()*/
@UseGuards(JwtAuthGuard)
@Controller('organismos')
export class OrganismoController {
  constructor(private readonly organismoService: OrganismoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo organismo' })
  create(@Body() createOrganismoDto: CreateOrganismoDto) {
    return this.organismoService.create(createOrganismoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los organismos (paginado)' })
  findAll(@Query() queryOrganismoDto: QueryOrganismoDto) {
    return this.organismoService.findAll(queryOrganismoDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un organismo por ID' })
  findOne(@Param('id') id: string) {
    return this.organismoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un organismo' })
  update(
    @Param('id') id: string,
    @Body() updateOrganismoDto: UpdateOrganismoDto,
  ) {
    return this.organismoService.update(id, updateOrganismoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un organismo' })
  delete(@Param('id') id: string) {
    return this.organismoService.delete(id);
  }
}
