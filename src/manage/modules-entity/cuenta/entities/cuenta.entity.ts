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
import { Banco } from '../../../modules-nomenclator/banco/entities/banco.entity';
import { TipoCuenta } from '../../../modules-nomenclator/tipo-cuenta/entities/tipo-cuenta.entity';

@Entity('cuentas')
@Index(['numero', 'banco_id'], { unique: true }) // Índice compuesto único
export class Cuenta {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50 })
  numero: string;

  @Column({ type: 'varchar', length: 200 })
  titular: string;

  @ManyToOne(() => TipoCuenta, { nullable: false, eager: true })
  @JoinColumn({ name: 'tipo_id' })
  tipo: TipoCuenta;

  @Column({ name: 'tipo_id' })
  tipo_id: string;

  @ManyToOne(() => Banco, { nullable: false, eager: true })
  @JoinColumn({ name: 'banco_id' })
  banco: Banco;

  @Column({ name: 'banco_id' })
  banco_id: string;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
