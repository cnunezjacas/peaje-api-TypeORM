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
import { ProveedorService } from '../services/proveedor.service';
import {
  CreateProveedorDto,
  UpdateProveedorDto,
  QueryProveedorDto,
} from '../dtos/proveedor.dto';

@ApiTags('proveedores')
@UseGuards(JwtAuthGuard)
@Controller('proveedores')
export class ProveedorController {
  constructor(private readonly proveedorService: ProveedorService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo proveedor' })
  create(@Body() createProveedorDto: CreateProveedorDto) {
    return this.proveedorService.create(createProveedorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los proveedores (paginado)' })
  findAll(@Query() query: QueryProveedorDto) {
    return this.proveedorService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un proveedor por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.proveedorService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un proveedor por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateProveedorDto: UpdateProveedorDto,
  ) {
    return this.proveedorService.update(id, updateProveedorDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un proveedor por ID (soft delete)' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.proveedorService.remove(id);
  }
}
