import {
  IsString,
  IsNumber,
  IsPositive,
  IsUUID,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateComprobanteDto {
  @ApiProperty({
    description: 'Nombre del comprobante',
    example: 'Comprobante de Pago Efectivo',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Código identificador del comprobante',
    example: 'CPE',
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
    description: 'Valor monetario del comprobante',
    example: 50.0,
  })
  @IsNumber({}, { message: 'El valor debe ser un número' })
  @IsPositive({ message: 'El valor debe ser un número positivo' })
  valor: number;

  @ApiProperty({
    description: 'ID de la moneda asociada',
    example: 'uuid-de-la-moneda',
  })
  @IsUUID('4', { message: 'El moneda_id debe ser un UUID válido' })
  moneda_id: string;
}
