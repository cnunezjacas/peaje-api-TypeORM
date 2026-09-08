import { IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTipoCuentaDto {
  @ApiProperty({
    description: 'Nombre del tipo de cuenta',
    example: 'Cuenta de Ahorro',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Código identificador del tipo de cuenta',
    example: 'CA',
    minLength: 1,
    maxLength: 20,
  })
  @IsString({ message: 'El código debe ser un texto' })
  @MinLength(1, { message: 'El código debe tener al menos 1 carácter' })
  @MaxLength(20, { message: 'El código no puede exceder 20 caracteres' })
  codigo: string;
}
