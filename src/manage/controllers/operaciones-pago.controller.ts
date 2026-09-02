import {
  Controller,
  Get,
  Query,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { OAuthBearerUser } from 'src/auth/strategies/oauth-bearer.strategy';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { OperacionesPagoService } from '../services/operaciones-pago.service';
import {
  QueryOperacionesPagoDto,
  CreateOperacionesPagoDto,
} from '../dtos/operaciones-pago.dto';
import { OAuthBearerGuard } from 'src/auth/guards/oauth-bearer.guard';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@ApiTags('operaciones-pago')
@Controller('operaciones-pago')
export class OperacionesPagoController {
  constructor(
    private readonly operacionesPagoService: OperacionesPagoService,
  ) {}

  //@UseGuards(OAuthBearerGuard)
  @Post()
  @ApiOperation({ summary: 'Registrar una nueva operación de pago' })
  create(
    @Body() createDto: CreateOperacionesPagoDto,
    @Req() req: Request & { user: OAuthBearerUser },
  ) {
    if (req.user && req.user.clientDbId) {
      createDto.oAuthClientId = req.user.clientDbId;
    }
    return this.operacionesPagoService.create(createDto);
  }

  @UseGuards(JwtAuthGuard)
  @Get()
  @ApiOperation({
    summary: 'Obtener las operaciones de pago con paginado y filtros',
  })
  findAll(@Query() query: QueryOperacionesPagoDto) {
    return this.operacionesPagoService.findAll(query);
  }
}
