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
import { FormasDePagoService } from '../services/formas-pago.service';
import { CreateFormasDePagoDto } from '../dtos/create-formas-pago.dto';
import { UpdateFormasDePagoDto } from '../dtos/update-formas-pago.dto';
import { QueryFormasDePagoDto } from '../dtos/query-formas-pago.dto';

@ApiTags('formas-pago')
/* @ApiBearerAuth() */
@UseGuards(JwtAuthGuard)
@Controller('formas-pago')
export class FormasDePagoController {
  constructor(private readonly formasDePagoService: FormasDePagoService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva forma de pago' })
  create(@Body() createFormasDePagoDto: CreateFormasDePagoDto) {
    return this.formasDePagoService.create(createFormasDePagoDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las formas de pago (paginado)' })
  findAll(@Query() queryFormasDePagoDto: QueryFormasDePagoDto) {
    return this.formasDePagoService.findAll(queryFormasDePagoDto);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una forma de pago por ID' })
  findOne(@Param('id') id: string) {
    return this.formasDePagoService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una forma de pago' })
  update(
    @Param('id') id: string,
    @Body() updateFormasDePagoDto: UpdateFormasDePagoDto,
  ) {
    return this.formasDePagoService.update(id, updateFormasDePagoDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar (soft delete) una forma de pago' })
  delete(@Param('id') id: string) {
    return this.formasDePagoService.delete(id);
  }
}
