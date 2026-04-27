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
import { OperadorService } from '../services/operador.service';
import {
  CreateOperadorDto,
  UpdateOperadorDto,
  QueryOperadorDto,
} from '../dtos/operador.dto';

@ApiTags('operadores')
@UseGuards(JwtAuthGuard)
@Controller('operadores')
export class OperadorController {
  constructor(private readonly operadorService: OperadorService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo operador' })
  create(@Body() createOperadorDto: CreateOperadorDto) {
    return this.operadorService.create(createOperadorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los operadores (paginado)' })
  findAll(@Query() query: QueryOperadorDto) {
    return this.operadorService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un operador por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.operadorService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un operador por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateOperadorDto: UpdateOperadorDto,
  ) {
    return this.operadorService.update(id, updateOperadorDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un operador por ID (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.operadorService.remove(id);
  }
}
