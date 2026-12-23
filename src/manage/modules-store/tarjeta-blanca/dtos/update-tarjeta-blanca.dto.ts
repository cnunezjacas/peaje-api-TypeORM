import { PartialType } from '@nestjs/swagger';
import { CreateTarjetaBlancaDto } from './create-tarjeta-blanca.dto';

export class UpdateTarjetaBlancaDto extends PartialType(
  CreateTarjetaBlancaDto,
) {}
