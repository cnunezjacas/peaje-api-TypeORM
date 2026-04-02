import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsOptional,
  IsInt,
  Min,
  IsEnum,
  IsDateString,
  IsNumber,
  IsString,
  IsObject,
  IsUUID,
} from 'class-validator';
import { PaymentMethods } from '../enums/payment-metohods.enum';
import { OperationTypes } from '../enums/operation-types.enum';
import { OperacionesPago } from '../entities/operaciones-pago.entity';

export class CreateOperacionesPagoDto {
  @ApiProperty({
    enum: PaymentMethods,
    description: 'Método de pago de la operación',
  })
  @IsEnum(PaymentMethods)
  metodo_pago: PaymentMethods;

  @ApiProperty({ description: 'Monto de la operación' })
  @IsNumber()
  @Min(0)
  monto: number;

  @ApiPropertyOptional({ description: 'Tarjeta (si aplica)' })
  @IsOptional()
  @IsString()
  tarjeta?: string;

  @ApiProperty({
    enum: OperationTypes,
    description: 'Tipo de operación (Debito o Credito)',
  })
  @IsEnum(OperationTypes)
  tipo_operacion: OperationTypes;

  @ApiPropertyOptional({ description: 'ID del cliente OAuth (si aplica)' })
  @IsOptional()
  @IsUUID()
  oAuthClientId?: string;

  @ApiPropertyOptional({
    description: 'Datos adicionales de la operación en formato JSON',
  })
  @IsOptional()
  @IsObject()
  extra_data?: any;

  @ApiProperty({
    description: 'Momento de la operación (ISO string)',
    example: '2023-01-01T00:00:00.000Z',
  })
  @IsDateString()
  momento_operacion: Date;
}

export class QueryOperacionesPagoDto {
  @ApiPropertyOptional({ description: 'Página actual', default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({
    description: 'Cantidad de registros por página',
    default: 10,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;

  @ApiPropertyOptional({
    enum: PaymentMethods,
    description: 'Filtrar por método de pago',
  })
  @IsOptional()
  @IsEnum(PaymentMethods)
  metodo_pago?: PaymentMethods;

  @ApiPropertyOptional({
    description: 'Fecha de inicio (ISO string)',
    example: '2023-01-01T00:00:00.000Z',
  })
  @IsOptional()
  @IsDateString()
  startDate?: string;

  @ApiPropertyOptional({
    description: 'Fecha de fin (ISO string)',
    example: '2023-12-31T23:59:59.999Z',
  })
  @IsOptional()
  @IsDateString()
  endDate?: string;
}

export class PaginatedOperacionesPagoResult {
  data: OperacionesPago[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
