import { PartialType } from '@nestjs/swagger';
import { CreateTarjetaProducidaDto } from './create-tarjeta-producida.dto';

export class UpdateTarjetaProducidaDto extends PartialType(
  CreateTarjetaProducidaDto,
) {}
