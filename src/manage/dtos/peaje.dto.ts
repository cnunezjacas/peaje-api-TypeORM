import { IsEnum, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { MUNICIPIO, PROVINCIA } from '../enums/dpa.enum';

export class CreatePeajeDto {
  @ApiProperty({ description: 'Nombre del peaje' })
  @IsString()
  @IsNotEmpty()
  nombre: string;

  @ApiProperty({ description: 'Código del peaje' })
  @IsString()
  @IsNotEmpty()
  codigo: string;

  @ApiProperty({ description: 'Dirección del peaje' })
  @IsString()
  @IsNotEmpty()
  direccion: string;

  @ApiProperty({
    description: 'Provincia donde se ubica el peaje',
    enum: PROVINCIA,
  })
  @IsEnum(PROVINCIA)
  provincia: PROVINCIA;

  @ApiProperty({
    description: 'Municipio donde se ubica el peaje',
    enum: MUNICIPIO,
  })
  @IsEnum(MUNICIPIO)
  municipio: MUNICIPIO;

  @ApiProperty({ description: 'Teléfono de contacto del peaje' })
  @IsString()
  @IsNotEmpty()
  telefono: string;

  @ApiProperty({ description: 'NIT del peaje' })
  @IsNumber()
  @IsNotEmpty()
  nit: number;

  @ApiProperty({ description: 'Banco CUP asociado al peaje' })
  @IsString()
  @IsNotEmpty()
  banco_cup: string;

  @ApiProperty({ description: 'Titular de la cuenta CUP' })
  @IsString()
  @IsNotEmpty()
  titular_cup: string;

  @ApiProperty({ description: 'Número de cuenta CUP' })
  @IsString()
  @IsNotEmpty()
  cuenta_cup: string;

  @ApiProperty({ description: 'Banco divisas asociado al peaje' })
  @IsString()
  @IsNotEmpty()
  banco_div: string;

  @ApiProperty({ description: 'Titular de la cuenta en divisas' })
  @IsString()
  @IsNotEmpty()
  titular_div: string;

  @ApiProperty({ description: 'Número de cuenta en divisas' })
  @IsString()
  @IsNotEmpty()
  cuenta_div: string;

  @ApiProperty({ description: 'Número de registro comercial' })
  @IsString()
  @IsNotEmpty()
  registro_comercial: string;

  @ApiProperty({ description: 'Número de registro mercantil' })
  @IsString()
  @IsNotEmpty()
  registro_mercantil: string;
}

export class UpdatePeajeDto extends PartialType(CreatePeajeDto) {}
