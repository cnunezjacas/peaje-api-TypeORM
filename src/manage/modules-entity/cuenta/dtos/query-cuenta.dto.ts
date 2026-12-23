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

export class QueryCuentaDto {
  @ApiPropertyOptional({
    description: 'Buscar por número, titular o nombre del banco',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por banco',
  })
  @IsOptional()
  @IsUUID()
  banco_id?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por tipo de cuenta',
  })
  @IsOptional()
  @IsUUID()
  tipo_id?: string;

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
