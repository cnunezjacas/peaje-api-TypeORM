import { PartialType } from '@nestjs/swagger';
import { CreateExentoDto } from './create-exento.dto';

export class UpdateExentoDto extends PartialType(CreateExentoDto) {}
