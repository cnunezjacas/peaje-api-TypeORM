import {
  IsOptional,
  IsString,
  IsInt,
  Min,
  IsPositive,
  IsUUID,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class QueryRecepcionTarjetaBlancaDto {
  @ApiPropertyOptional({
    description: 'Buscar por número, factura o registrado',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por producto (tarjeta blanca)',
  })
  @IsOptional()
  @IsUUID()
  producto_id?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por proveedor',
  })
  @IsOptional()
  @IsUUID()
  proveedor_id?: string;

  @ApiPropertyOptional({
    description: 'Número de página (inicia en 1)',
    default: 1,
  })
  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @IsPositive()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Resultados por página',
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}
