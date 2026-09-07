import { IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateOrganismoDto {
  @ApiProperty({
    description: 'Nombre completo del organismo',
    example: 'Ministerio de Transporte',
    minLength: 3,
    maxLength: 100,
  })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  @MaxLength(100, { message: 'El nombre no puede exceder 100 caracteres' })
  nombre: string;

  @ApiProperty({
    description: 'Siglas del organismo',
    example: 'MITRANS',
    minLength: 1,
    maxLength: 50,
  })
  @IsString({ message: 'Las siglas deben ser un texto' })
  @MinLength(1, { message: 'Las siglas deben tener al menos 1 carácter' })
  @MaxLength(50, { message: 'Las siglas no pueden exceder 50 caracteres' })
  siglas: string;
}
