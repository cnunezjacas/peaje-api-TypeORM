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
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../auth/guards/jwt-auth.guard';
import { TerminalService } from '../services/terminal.service';
import { CreateTerminalDto, UpdateTerminalDto } from '../dtos/terminal.dto';

@ApiTags('terminales')
@UseGuards(JwtAuthGuard)
@Controller('terminales')
export class TerminalController {
  constructor(private readonly terminalService: TerminalService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un nuevo terminal' })
  create(@Body() createDto: CreateTerminalDto) {
    return this.terminalService.create(createDto);
  }

  @Get()
  @ApiOperation({
    summary: 'Listar terminales, opcionalmente filtrados por punto de venta',
  })
  @ApiQuery({ name: 'punto_venta_id', required: false, type: String })
  findAll(@Query('punto_venta_id') puntoVentaId?: string) {
    return this.terminalService.findAll(puntoVentaId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un terminal por ID' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.terminalService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un terminal por ID' })
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateDto: UpdateTerminalDto,
  ) {
    return this.terminalService.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un terminal por ID' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.terminalService.remove(id);
  }
}
