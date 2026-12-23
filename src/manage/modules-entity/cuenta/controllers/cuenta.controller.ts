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
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../../../auth/guards/jwt-auth.guard';
import { CuentaService } from '../services/cuenta.service';
import { CreateCuentaDto } from '../dtos/create-cuenta.dto';
import { UpdateCuentaDto } from '../dtos/update-cuenta.dto';
import { QueryCuentaDto } from '../dtos/query-cuenta.dto';

@ApiTags('cuentas')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cuentas')
export class CuentaController {
  constructor(private readonly cuentaService: CuentaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva cuenta' })
  create(@Body() createDto: CreateCuentaDto) {
    return this.cuentaService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las cuentas (paginado)' })
  findAll(@Query() queryDto: QueryCuentaDto) {
    return this.cuentaService.findAll(queryDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una cuenta por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.cuentaService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una cuenta' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: UpdateCuentaDto,
  ) {
    return this.cuentaService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una cuenta' })
  delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.cuentaService.delete(id);
  }
}
