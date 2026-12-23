import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { TarjetaBlanca } from '../../tarjeta-blanca/entities/tarjeta-blanca.entity';
import { Proveedor } from '../../../entities/proveedor.entity';
import { Moneda } from '../../../modules-nomenclator/moneda/entities/moneda.entity';

@Entity('recepciones_tarjeta_blanca')
export class RecepcionTarjetaBlanca {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50, unique: true })
  numero: string;

  @Column({ type: 'date' })
  fecha: Date;

  @ManyToOne(() => TarjetaBlanca, { nullable: false, eager: true })
  @JoinColumn({ name: 'producto_id' })
  producto: TarjetaBlanca;

  @Column({ name: 'producto_id' })
  producto_id: string;

  @Column({ type: 'int' })
  cantidad: number;

  @ManyToOne(() => Proveedor, { nullable: false, eager: true })
  @JoinColumn({ name: 'proveedor_id' })
  proveedor: Proveedor;

  @Column({ name: 'proveedor_id' })
  proveedor_id: string;

  @Column({ type: 'int', default: 0 })
  existencias: number;

  @Column({ name: 'no_factura', type: 'varchar', length: 100, nullable: true })
  no_factura: string | null;

  @ManyToOne(() => Moneda, { nullable: true, eager: true })
  @JoinColumn({ name: 'moneda_cheque_id' })
  moneda_cheque: Moneda;

  @Column({ name: 'moneda_cheque_id', nullable: true })
  moneda_cheque_id: string | null;

  @Column({
    name: 'cheque',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  cheque: number | null;

  @ManyToOne(() => Moneda, { nullable: true, eager: true })
  @JoinColumn({ name: 'moneda_costo_id' })
  moneda_costo: Moneda;

  @Column({ name: 'moneda_costo_id', nullable: true })
  moneda_costo_id: string | null;

  @Column({
    name: 'costos',
    type: 'numeric',
    precision: 14,
    scale: 2,
    nullable: true,
  })
  costos: number | null;

  @Column({ type: 'varchar', length: 200, nullable: true })
  registrado: string | null;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
