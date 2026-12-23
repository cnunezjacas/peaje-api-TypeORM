import {
  IsString,
  IsNumber,
  IsOptional,
  IsUUID,
  IsDateString,
  MinLength,
  MaxLength,
  Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRecepcionTarjetaBlancaDto {
  @ApiProperty({
    description: 'Número de recepción (letras y números)',
    example: 'RTB-2026-001',
  })
  @IsString()
  @MinLength(1)
  @MaxLength(50)
  numero: string;

  @ApiProperty({
    description: 'Fecha de recepción',
    example: '2026-09-10',
  })
  @IsDateString({}, { message: 'La fecha debe tener formato YYYY-MM-DD' })
  fecha: string;

  @ApiProperty({
    description: 'ID del producto (tarjeta blanca)',
    example: 'uuid-tarjeta-blanca',
  })
  @IsUUID('4', { message: 'El producto_id debe ser un UUID válido' })
  producto_id: string;

  @ApiProperty({
    description: 'Cantidad recibida',
    example: 100,
  })
  @IsNumber()
  @Min(1, { message: 'La cantidad debe ser mayor a 0' })
  cantidad: number;

  @ApiProperty({
    description: 'ID del proveedor',
    example: 'uuid-proveedor',
  })
  @IsUUID('4', { message: 'El proveedor_id debe ser un UUID válido' })
  proveedor_id: string;

  @ApiProperty({
    description: 'Existencias actuales',
    example: 500,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  existencias?: number = 0;

  @ApiProperty({
    description: 'Número de factura',
    example: 'FACT-001',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(100)
  no_factura?: string;

  @ApiProperty({
    description: 'ID de la moneda para el cheque',
    example: 'uuid-moneda',
    required: false,
  })
  @IsOptional()
  @IsUUID('4')
  moneda_cheque_id?: string;

  @ApiProperty({
    description: 'Monto del cheque',
    example: 1000.5,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  cheque?: number;

  @ApiProperty({
    description: 'ID de la moneda para los costos',
    example: 'uuid-moneda',
    required: false,
  })
  @IsOptional()
  @IsUUID('4')
  moneda_costo_id?: string;

  @ApiProperty({
    description: 'Monto de los costos',
    example: 800.0,
    required: false,
  })
  @IsOptional()
  @IsNumber()
  costos?: number;

  @ApiProperty({
    description: 'Nombre de la persona que registró',
    example: 'Juan Pérez',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(200)
  registrado?: string;
}
