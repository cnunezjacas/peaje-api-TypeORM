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
import { Moneda } from '../../moneda/entities/moneda.entity';

@Entity('comprobantes')
export class Comprobante {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 100, unique: true })
  nombre: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 20, unique: true })
  codigo: string;

  @Column({ type: 'int' })
  nomenclador: number;

  @Column({ type: 'numeric' })
  valor: number;

  @ManyToOne(() => Moneda, { nullable: false, eager: true })
  @JoinColumn({ name: 'moneda_id' })
  moneda: Moneda;

  @Column({ name: 'moneda_id' })
  moneda_id: string;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
