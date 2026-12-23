import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsArray,
  IsNumber,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateEstacionesDto {
  @ApiProperty({
    description: 'Código único de la estación',
    example: 'EST-001',
  })
  @IsString()
  @IsNotEmpty({ message: 'El código es obligatorio' })
  @MinLength(2, { message: 'El código debe tener al menos 2 caracteres' })
  @MaxLength(50, { message: 'El código no puede exceder 50 caracteres' })
  codigo: string;

  @ApiProperty({
    description: 'Nombre de la estación',
    example: 'Estación Central',
  })
  @IsString()
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(150, { message: 'El nombre no puede exceder 150 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Dirección de la estación',
    example: 'Calle 10 #456',
  })
  @IsString()
  @IsNotEmpty({ message: 'La dirección es obligatoria' })
  @MaxLength(255, { message: 'La dirección no puede exceder 255 caracteres' })
  direccion: string;

  @ApiProperty({ description: 'ID de la provincia', format: 'uuid' })
  @IsUUID('4', { message: 'El ID de provincia no es válido' })
  @IsNotEmpty({ message: 'La provincia es obligatoria' })
  provincia_id: string;

  @ApiProperty({ description: 'ID del municipio', format: 'uuid' })
  @IsUUID('4', { message: 'El ID de municipio no es válido' })
  @IsNotEmpty({ message: 'El municipio es obligatorio' })
  municipio_id: string;

  @ApiPropertyOptional({
    description: 'Teléfonos de contacto',
    type: [String],
    example: ['+53 5551234', '+53 5555678'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true, message: 'Cada teléfono debe ser un string' })
  telefonos?: string[];

  @ApiProperty({
    description: 'Número de identificación tributaria',
    example: 123456789,
  })
  @Type(() => Number)
  @IsNumber({}, { message: 'El NIT debe ser un número' })
  @IsNotEmpty({ message: 'El NIT es obligatorio' })
  nit: number;

  /*   @ApiProperty({ description: 'ID de la cuenta CUC', format: 'uuid' })
  @IsUUID('4', { message: 'El ID de cuenta CUC no es válido' })
  @IsNotEmpty({ message: 'La cuenta CUC es obligatoria' })
  cuenta_cuc_id: string;
 */
  @ApiProperty({ description: 'ID de la cuenta CUP', format: 'uuid' })
  @IsUUID('4', { message: 'El ID de cuenta CUP no es válido' })
  @IsNotEmpty({ message: 'La cuenta CUP es obligatoria' })
  cuenta_cup_id: string;
}
