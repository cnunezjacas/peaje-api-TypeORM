import {
  IsString,
  IsNumber,
  IsPositive,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMonedaDto {
  @ApiProperty({
    description: 'Nombre completo de la moneda',
    example: 'Peso Cubano',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Siglas de la moneda',
    example: 'CUP',
    minLength: 1,
    maxLength: 20,
  })
  @IsString({ message: 'Las siglas deben ser un texto' })
  @MinLength(1, { message: 'Las siglas deben tener al menos 1 carácter' })
  @MaxLength(20, { message: 'Las siglas no pueden exceder 20 caracteres' })
  siglas: string;

  @ApiProperty({
    description: 'Nomenclador numérico identificador',
    example: 1,
  })
  @IsNumber()
  @IsPositive()
  nomenclador: number;

  @ApiProperty({
    description: 'Tasa de cambio',
    example: 120.5,
  })
  @IsNumber()
  @IsPositive()
  tasa: number;

  @ApiProperty({
    description: 'Denominación local (cóndor)',
    example: 'Pesos',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  condor: string;

  @ApiProperty({
    description: 'Símbolo o código de la moneda',
    example: '$',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(20)
  moneda: string;
}
