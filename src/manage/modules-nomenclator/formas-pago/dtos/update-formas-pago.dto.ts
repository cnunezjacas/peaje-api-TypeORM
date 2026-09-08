import { PartialType } from '@nestjs/swagger';
import { CreateFormasDePagoDto } from './create-formas-pago.dto';

export class UpdateFormasDePagoDto extends PartialType(CreateFormasDePagoDto) {}
