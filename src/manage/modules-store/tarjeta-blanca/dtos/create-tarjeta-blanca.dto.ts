import {
  IsString,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsArray,
  ValidateNested,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { CostoTarjetaBlancaDto } from './costo-tarjeta-blanca.dto';

export class CreateTarjetaBlancaDto {
  @ApiProperty({
    description: 'Código único de la tarjeta blanca',
    example: 'TB001',
  })
  @IsString({ message: 'El código debe ser un texto' })
  @MinLength(1, { message: 'El código debe tener al menos 1 carácter' })
  @MaxLength(50, { message: 'El código no puede exceder 50 caracteres' })
  codigo: string;

  @ApiProperty({
    description: 'Descripción de la tarjeta',
    example: 'Tarjeta blanca estándar',
  })
  @IsString({ message: 'La descripción debe ser un texto' })
  /* @MinLength(3, { message: 'La descripción debe tener al menos 3 caracteres' }) */
  @MaxLength(200, { message: 'La descripción no puede exceder 200 caracteres' })
  @IsOptional()
  descripcion?: string;

  @ApiProperty({
    description: 'Balance disponible',
    example: 1000,
    default: 0,
  })
  @IsOptional()
  @IsNumber({}, { message: 'El balance debe ser un número' })
  balance?: number = 0;

  @ApiProperty({
    description: 'Indicador SAM (checkbox)',
    example: true,
    default: false,
  })
  @IsOptional()
  @IsBoolean()
  sam?: boolean = false;

  @ApiProperty({
    description: 'Costos en las diferentes monedas aprobadas en el país',
    type: [CostoTarjetaBlancaDto],
    required: false,
  })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CostoTarjetaBlancaDto)
  costos?: CostoTarjetaBlancaDto[] = [];
}
