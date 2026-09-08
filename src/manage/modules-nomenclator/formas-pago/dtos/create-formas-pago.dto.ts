import {
  IsString,
  IsNumber,
  IsPositive,
  IsOptional,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFormasDePagoDto {
  @ApiProperty({
    description: 'Descripción de la forma de pago',
    example: 'Efectivo',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'La descripción debe ser un texto' })
  @MinLength(3, { message: 'La descripción debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'La descripción no puede exceder 100 caracteres' })
  descripcion: string;

  @ApiProperty({
    description: 'Nomenclador numérico identificador',
    example: 1,
  })
  @IsNumber({}, { message: 'El nomenclador debe ser un número' })
  @IsPositive({ message: 'El nomenclador debe ser un número positivo' })
  nomenclador: number;

  @ApiProperty({
    description: 'Detalles adicionales',
    example: 'Pago en efectivo directo',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  detalles?: string;
}
