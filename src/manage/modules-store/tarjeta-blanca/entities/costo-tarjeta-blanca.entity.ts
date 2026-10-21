import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { TarjetaBlanca } from './tarjeta-blanca.entity';
import { Moneda } from '../../../modules-nomenclator/moneda/entities/moneda.entity';

@Entity('costos_tarjeta_blanca')
export class CostoTarjetaBlanca {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => TarjetaBlanca, (tb) => tb.costos, {
    onDelete: 'CASCADE',
    nullable: false,
  })
  @JoinColumn({ name: 'tarjeta_blanca_id' })
  tarjeta_blanca: TarjetaBlanca;

  @Column({ name: 'tarjeta_blanca_id' })
  tarjeta_blanca_id: string;

  @ManyToOne(() => Moneda, { nullable: false, eager: true })
  @JoinColumn({ name: 'moneda_id' })
  moneda: Moneda;

  @Column({ name: 'moneda_id' })
  moneda_id: string;

  @Column({ type: 'numeric', precision: 14, scale: 2 })
  costo: number;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}