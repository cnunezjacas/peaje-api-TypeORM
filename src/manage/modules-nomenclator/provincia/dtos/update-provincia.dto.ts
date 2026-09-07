import { PartialType } from '@nestjs/swagger';
import { CreateProvinciaDto } from './create-provincia.dto';

// PartialType hace que todos los campos sean opcionales
export class UpdateProvinciaDto extends PartialType(CreateProvinciaDto) {}