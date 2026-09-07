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
import { BancoService } from '../services/banco.service';
import { CreateBancoDto } from '../dtos/create-banco.dto';
import { UpdateBancoDto } from '../dtos/update-banco.dto';
import { QueryBancoDto } from '../dtos/query-banco.dto';

@ApiTags('bancos')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('bancos')
export class BancoController {
  constructor(private readonly bancoService: BancoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo banco' })
  create(@Body() createBancoDto: CreateBancoDto) {
    return this.bancoService.create(createBancoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los bancos (paginado)' })
  findAll(@Query() queryBancoDto: QueryBancoDto) {
    return this.bancoService.findAll(queryBancoDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un banco por ID' })
  findOne(@Param('id') id: string) {
    return this.bancoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un banco' })
  update(@Param('id') id: string, @Body() updateBancoDto: UpdateBancoDto) {
    return this.bancoService.update(id, updateBancoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) un banco' })
  delete(@Param('id') id: string) {
    return this.bancoService.delete(id);
  }
}
