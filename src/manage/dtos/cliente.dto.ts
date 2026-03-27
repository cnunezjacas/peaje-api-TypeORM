import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CATEGORIA_CLIENTE } from '../enums/cliente.enum';
import { MUNICIPIO, PROVINCIA } from '../enums/dpa.enum';

export class CreateClienteDto {
  @ApiProperty({
    description: 'Categoría del cliente',
    enum: CATEGORIA_CLIENTE,
  })
  @IsEnum(CATEGORIA_CLIENTE)
  categoria: CATEGORIA_CLIENTE;

  @ApiProperty({ description: 'Código único del cliente' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ description: 'Nombre del cliente' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiPropertyOptional({ description: 'Siglas del cliente' })
  @IsString()
  @IsOptional()
  siglas?: string;

  @ApiPropertyOptional({ description: 'Organismo al que pertenece el cliente' })
  @IsString()
  @IsOptional()
  organismo?: string;

  @ApiPropertyOptional({ description: 'Identificador tributario del cliente' })
  @IsString()
  @IsOptional()
  id_tributaria?: string;

  @ApiPropertyOptional({ description: 'Banco CUP asociado al cliente' })
  @IsString()
  @IsOptional()
  banco_cup?: string;

  @ApiPropertyOptional({ description: 'Titular de la cuenta CUP' })
  @IsString()
  @IsOptional()
  titular_cup?: string;

  @ApiPropertyOptional({ description: 'Número de cuenta CUP' })
  @IsString()
  @IsOptional()
  cuenta_cup?: string;

  @ApiPropertyOptional({ description: 'Banco divisas asociado al cliente' })
  @IsString()
  @IsOptional()
  banco_div?: string;

  @ApiPropertyOptional({ description: 'Titular de la cuenta en divisas' })
  @IsString()
  @IsOptional()
  titular_div?: string;

  @ApiPropertyOptional({ description: 'Número de cuenta en divisas' })
  @IsString()
  @IsOptional()
  cuenta_div?: string;

  @ApiPropertyOptional({ description: 'Número de registro comercial' })
  @IsString()
  @IsOptional()
  registro_comercial?: string;

  @ApiPropertyOptional({ description: 'Número de registro mercantil' })
  @IsString()
  @IsOptional()
  registro_mercantil?: string;

  @ApiProperty({
    description: 'Números de teléfono del cliente',
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  telefonos: string[];

  @ApiProperty({
    description: 'Provincia donde se ubica el cliente',
    enum: PROVINCIA,
  })
  @IsEnum(PROVINCIA)
  provincia: PROVINCIA;

  @ApiProperty({
    description: 'Municipio donde se ubica el cliente',
    enum: MUNICIPIO,
  })
  @IsEnum(MUNICIPIO)
  municipio: MUNICIPIO;

  @ApiProperty({ description: 'Dirección del cliente' })
  @IsString()
  @IsNotEmpty()
  direccion: string;
}

export class UpdateClienteDto extends PartialType(CreateClienteDto) {}

export class QueryClienteDto {
  @ApiPropertyOptional({
    description: 'Número de página (inicia en 1)',
    default: 1,
  })
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  @IsOptional()
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Resultados por página', default: 10 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  limit?: number = 10;

  @ApiPropertyOptional({
    description: 'Buscar por nombre, siglas u organismo',
  })
  @IsString()
  @IsOptional()
  search?: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
