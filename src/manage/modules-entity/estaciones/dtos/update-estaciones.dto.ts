import { PartialType } from '@nestjs/swagger';
import { CreateEstacionesDto } from './create-estaciones.dto';

export class UpdateEstacionesDto extends PartialType(CreateEstacionesDto) {}
