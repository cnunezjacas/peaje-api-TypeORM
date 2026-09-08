import {
  IsString,
  IsNumber,
  IsPositive,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVehiculoDto {
  @ApiProperty({
    description: 'Nombre del tipo de vehículo',
    example: 'LADA 3000',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Código identificador del vehículo',
    example: 'AUT',
    minLength: 1,
    maxLength: 20,
  })
  @IsString({ message: 'El código debe ser un texto' })
  @MinLength(1, { message: 'El código debe tener al menos 1 carácter' })
  @MaxLength(20, { message: 'El código no puede exceder 20 caracteres' })
  codigo: string;

  @ApiProperty({
    description: 'Tasa de peaje para este vehículo',
    example: 50.0,
  })
  @IsNumber({}, { message: 'La tasa debe ser un número' })
  @IsPositive({ message: 'La tasa debe ser un número positivo' })
  tasa: number;

  @ApiProperty({
    description: 'Nomenclador numérico identificador',
    example: 1,
  })
  @IsNumber({}, { message: 'El nomenclador debe ser un número' })
  @IsPositive({ message: 'El nomenclador debe ser un número positivo' })
  nomenclador: number;
}
