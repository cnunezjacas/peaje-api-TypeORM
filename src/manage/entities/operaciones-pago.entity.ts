import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { PaymentMethods } from '../enums/payment-metohods.enum';
import { OperationTypes } from '../enums/operation-types.enum';
import { OAuthClient } from '../../auth/entities/oauth-client.entity';

@Entity('operaciones_pago')
export class OperacionesPago {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: PaymentMethods,
  })
  metodo_pago: PaymentMethods;

  @Column('decimal', { precision: 10, scale: 2 })
  monto: number;

  @Column({ nullable: true })
  tarjeta: string;

  @Column({
    type: 'enum',
    enum: OperationTypes,
  })
  tipo_operacion: OperationTypes;

  @ManyToOne(() => OAuthClient, { eager: true, nullable: true })
  oAuthClient: OAuthClient;

  @Column({ type: 'jsonb', nullable: true })
  extra_data: any;

  @Column()
  momento_operacion: Date;
}
