import {
  IsOptional,
  IsString,
  IsInt,
  Min,
  IsPositive,
  IsEnum,
} from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ModeloTarjeta } from '../enums/modelo-tarjeta.enum';
import { CategoriaTarjeta } from '../enums/categoria-tarjeta.enum';

export class QueryTarjetaProducidaDto {
  @ApiPropertyOptional({
    description: 'Buscar por código o descripción',
  })
  @IsOptional()
  @IsString()
  search?: string;

  @ApiPropertyOptional({
    description: 'Filtrar por modelo',
    enum: ModeloTarjeta,
  })
  @IsOptional()
  @IsEnum(ModeloTarjeta)
  modelo?: ModeloTarjeta;

  @ApiPropertyOptional({
    description: 'Filtrar por categoría',
    enum: CategoriaTarjeta,
  })
  @IsOptional()
  @IsEnum(CategoriaTarjeta)
  categoria?: CategoriaTarjeta;

  @ApiPropertyOptional({
    description: 'Filtrar por SAM',
  })
  @IsOptional()
  @Type(() => Boolean)
  sam?: boolean;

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
