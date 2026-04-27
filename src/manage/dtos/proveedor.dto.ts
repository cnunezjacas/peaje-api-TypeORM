import { IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Min } from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateProveedorDto {
  @ApiProperty({ description: 'Código único del proveedor' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ description: 'Nombre del proveedor' })
  @IsString()
  @IsNotEmpty()
  nombre: string;
}

export class UpdateProveedorDto extends PartialType(CreateProveedorDto) {}

export class QueryProveedorDto {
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
}
