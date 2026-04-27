import {
  IsEnum,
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
import { RolOperador } from '../enums/rol-operador.enum';
import { EstadoOperador } from '../enums/estado-operador.enum';

export class CreateOperadorDto {
  @ApiProperty({ description: 'Nombre del operador' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({
    description: 'Rol del operador',
    enum: RolOperador,
  })
  @IsEnum(RolOperador)
  rol: RolOperador;

  @ApiProperty({
    description: 'Estado del operador',
    enum: EstadoOperador,
    default: EstadoOperador.ACTIVO,
  })
  @IsEnum(EstadoOperador)
  @IsOptional()
  estado?: EstadoOperador;

  @ApiProperty({ description: 'Código único del operador' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ description: 'ID del peaje al que pertenece' })
  @IsUUID()
  @IsNotEmpty()
  peajeId: string;
}

export class UpdateOperadorDto extends PartialType(CreateOperadorDto) {}

export class QueryOperadorDto {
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
    description: 'Buscar por nombre o código',
  })
  @IsString()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ description: 'Filtrar por peaje' })
  @IsUUID()
  @IsOptional()
  peajeId?: string;
}
