import { PartialType } from '@nestjs/swagger';
import { CreateRecepcionTarjetaBlancaDto } from './create-recepcion-tarjeta-blanca.dto';

export class UpdateRecepcionTarjetaBlancaDto extends PartialType(
  CreateRecepcionTarjetaBlancaDto,
) {}
