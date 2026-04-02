import {
  IsIP,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreatePuntoVentaDto {
  @ApiProperty({ description: 'Código del punto de venta' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiPropertyOptional({ description: 'Descripción del punto de venta' })
  @IsString()
  @IsOptional()
  descripcion?: string;

  @ApiProperty({ description: 'Dirección IP de la caja' })
  @IsIP()
  @IsNotEmpty()
  ip_caja: string;

  @ApiProperty({ description: 'Dirección IP de la barrera' })
  @IsIP()
  @IsNotEmpty()
  ip_barrera: string;

  @ApiProperty({
    description: 'ID del peaje al que pertenece el punto de venta',
  })
  @IsUUID()
  @IsNotEmpty()
  peaje_id: string;
}

export class UpdatePuntoVentaDto extends PartialType(CreatePuntoVentaDto) {}

export class QueryPuntoVentaDto {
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

  @ApiPropertyOptional({ description: 'Filtrar por ID de peaje' })
  @IsUUID()
  @IsOptional()
  peaje_id?: string;

  @ApiPropertyOptional({ description: 'Buscar por código o descripción' })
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
