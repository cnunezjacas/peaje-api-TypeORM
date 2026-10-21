import { IsUUID, IsNumber, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CostoTarjetaBlancaDto {
  @ApiProperty({
    description: 'ID de la moneda',
    example: 'uuid-de-la-moneda',
  })
  @IsUUID('4', { message: 'El moneda_id debe ser un UUID válido' })
  moneda_id: string;

  @ApiProperty({
    description: 'Costo en la moneda especificada',
    example: 100.5,
  })
  @IsNumber({}, { message: 'El costo debe ser un número' })
  @IsPositive({ message: 'El costo debe ser un número positivo' })
  costo: number;
}
