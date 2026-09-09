import {
  IsString,
  IsNumber,
  IsPositive,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExentoDto {
  @ApiProperty({
    description: 'Nombre del tipo de exención',
    example: 'Exención por Discapacidad',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Código identificador del exento',
    example: 'EXD',
    minLength: 1,
    maxLength: 20,
  })
  @IsString({ message: 'El código debe ser un texto' })
  @MinLength(1, { message: 'El código debe tener al menos 1 carácter' })
  @MaxLength(20, { message: 'El código no puede exceder 20 caracteres' })
  codigo: string;

  @ApiProperty({
    description: 'Nomenclador numérico identificador',
    example: 1,
  })
  @IsNumber({}, { message: 'El nomenclador debe ser un número' })
  @IsPositive({ message: 'El nomenclador debe ser un número positivo' })
  nomenclador: number;

  @ApiProperty({
    description: 'Detalles de la exención',
    example: 'Aplica para vehículos de personas con discapacidad',
    minLength: 1,
    maxLength: 500,
  })
  @IsString({ message: 'Los detalles deben ser un texto' })
  @MinLength(1, { message: 'Los detalles deben tener al menos 1 carácter' })
  @MaxLength(500, { message: 'Los detalles no pueden exceder 500 caracteres' })
  detalles: string;
}
