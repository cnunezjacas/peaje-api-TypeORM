import { PartialType } from '@nestjs/swagger';
import { CreateTipoCuentaDto } from './create-tipo-cuenta.dto';

export class UpdateTipoCuentaDto extends PartialType(CreateTipoCuentaDto) {}
