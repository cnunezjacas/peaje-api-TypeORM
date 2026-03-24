import {
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { ESTADO_TERMINAL } from '../enums/terminal.enum';

export class CreateTerminalDto {
  @ApiProperty({ description: 'Número de terminal' })
  @IsString()
  @IsNotEmpty()
  no_terminal: string;

  @ApiProperty({ description: 'Número de inventario' })
  @IsString()
  @IsNotEmpty()
  no_inventario: string;

  @ApiPropertyOptional({
    description: 'Estado del terminal',
    enum: ESTADO_TERMINAL,
    default: ESTADO_TERMINAL.ACTIVO,
  })
  @IsEnum(ESTADO_TERMINAL)
  @IsOptional()
  estado?: ESTADO_TERMINAL;

  @ApiProperty({ description: 'Código de acceso del terminal' })
  @IsString()
  @IsNotEmpty()
  codigo_acceso: string;

  @ApiProperty({ description: 'ID del punto de venta al que pertenece' })
  @IsUUID()
  @IsNotEmpty()
  punto_venta_id: string;
}

export class UpdateTerminalDto extends PartialType(CreateTerminalDto) {}
