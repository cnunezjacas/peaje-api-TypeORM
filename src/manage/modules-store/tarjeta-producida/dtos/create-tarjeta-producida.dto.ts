import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsEnum,
  IsUUID,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ModeloTarjeta } from '../enums/modelo-tarjeta.enum';
import { CategoriaTarjeta } from '../enums/categoria-tarjeta.enum';

export class CreateTarjetaProducidaDto {
  @ApiProperty({
    description: 'Código único de la tarjeta (solo letras mayúsculas)',
    example: 'TP001',
  })
  @IsString({ message: 'El código debe ser un texto' })
  @MinLength(1, { message: 'El código debe tener al menos 1 carácter' })
  @MaxLength(50, { message: 'El código no puede exceder 50 caracteres' })
  @Matches(/^[A-Z0-9]+$/, {
    message: 'El código solo puede contener letras mayúsculas y números',
  })
  codigo: string;

  @ApiProperty({
    description: 'Descripción de la tarjeta',
    example: 'Tarjeta producida estándar',
  })
  @IsString({ message: 'La descripción debe ser un texto' })
  @MinLength(3, { message: 'La descripción debe tener al menos 3 caracteres' })
  @MaxLength(200, { message: 'La descripción no puede exceder 200 caracteres' })
  descripcion: string;

  @ApiProperty({
    description: 'Modelo de la tarjeta',
    enum: ModeloTarjeta,
    example: ModeloTarjeta.CLIENTE,
  })
  @IsEnum(ModeloTarjeta, {
    message: 'El modelo debe ser CLIENTE, LLAVE u OPERADOR',
  })
  modelo: ModeloTarjeta;

  @ApiProperty({
    description: 'Categoría de la tarjeta',
    enum: CategoriaTarjeta,
    example: CategoriaTarjeta.ABONADO,
  })
  @IsEnum(CategoriaTarjeta, {
    message: 'La categoría debe ser ABONADO, ABONADO_LOCAL o EXENTO',
  })
  categoria: CategoriaTarjeta;

  @ApiProperty({
    description: 'Balance disponible',
    example: 1000,
    default: 0,
  })
  @IsOptional()
  @IsNumber({}, { message: 'El balance debe ser un número' })
  balance?: number = 0;

  @ApiProperty({
    description: 'Precio de venta',
    example: 500,
    default: 0,
  })
  @IsOptional()
  @IsNumber({}, { message: 'El precio de venta debe ser un número' })
  precio_venta?: number = 0;

  @ApiProperty({
    description: 'ID de la moneda asociada',
    example: 'uuid-de-la-moneda',
  })
  @IsUUID('4', { message: 'El moneda_id debe ser un UUID válido' })
  moneda_id: string;

  @ApiProperty({
    description: 'Ruta de la imagen del anverso',
    example: '/uploads/anverso/tp001.jpg',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  anverso?: string;

  @ApiProperty({
    description: 'Ruta del fichero chip',
    example: '/uploads/chip/tp001.bin',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(500)
  fichero_chip?: string;

  @ApiProperty({
    description: 'Código BIN',
    example: '123456',
    required: false,
  })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  bin?: string;

  @ApiProperty({
    description: 'Indicador de expiración',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  expira?: boolean = false;

  @ApiProperty({
    description: 'Mostrar moneda en la tarjeta',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  mostrar_moneda?: boolean = false;

  @ApiProperty({
    description: 'Mostrar importe en la tarjeta',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  importe?: boolean = false;

  @ApiProperty({
    description: 'Indicador SAM',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  sam?: boolean = false;
}
