import {
  IsString,
  IsNotEmpty,
  IsUUID,
  MinLength,
  MaxLength,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCuentaDto {
  @ApiProperty({
    description: 'Número de cuenta bancaria',
    example: '0102-0001-12-3456789012',
  })
  @IsString({ message: 'El número debe ser un texto' })
  @IsNotEmpty({ message: 'El número es obligatorio' })
  @MinLength(5, { message: 'El número debe tener al menos 5 caracteres' })
  @MaxLength(50, { message: 'El número no puede exceder 50 caracteres' })
  numero: string;

  @ApiProperty({
    description: 'Titular de la cuenta',
    example: 'Juan Pérez González',
  })
  @IsString({ message: 'El titular debe ser un texto' })
  @IsNotEmpty({ message: 'El titular es obligatorio' })
  @MinLength(3, { message: 'El titular debe tener al menos 3 caracteres' })
  @MaxLength(200, { message: 'El titular no puede exceder 200 caracteres' })
  titular: string;

  @ApiProperty({
    description: 'ID del tipo de cuenta',
    example: 'uuid-tipo-cuenta',
  })
  @IsUUID('4', { message: 'El tipo_id debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El tipo de cuenta es obligatorio' })
  tipo_id: string;

  @ApiProperty({
    description: 'ID del banco',
    example: 'uuid-banco',
  })
  @IsUUID('4', { message: 'El banco_id debe ser un UUID válido' })
  @IsNotEmpty({ message: 'El banco es obligatorio' })
  banco_id: string;
}
