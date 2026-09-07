import {
  IsString,
  IsNumber,
  IsPositive,
  MinLength,
  MaxLength,
  IsUUID,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateMunicipioDto {
  @ApiProperty({
    description: 'Código identificador del municipio',
    example: 101,
  })
  @IsNumber()
  @IsPositive()
  codigo: number;

  @ApiProperty({
    description: 'Nombre del municipio',
    example: 'Plaza de la Revolución',
    minLength: 3,
    maxLength: 100,
  })
  @IsString()
  @MinLength(3)
  @MaxLength(100)
  nombre: string;

  @ApiProperty({
    description: 'ID de la provincia a la que pertenece',
    example: 'uuid-de-la-provincia',
  })
  @IsUUID()
  provincia_id: string;
}
