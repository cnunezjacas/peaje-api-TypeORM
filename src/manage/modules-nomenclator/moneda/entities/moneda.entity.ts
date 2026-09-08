import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('monedas')
export class Moneda {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 100, unique: true })
  nombre: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 20, unique: true })
  siglas: string;

  @Column({ type: 'int' })
  nomenclador: number;

  @Column({ type: 'numeric', precision: 10, scale: 4 })
  tasa: number;

  @Column({ type: 'varchar', length: 100 })
  condor: string;

  @Column({ type: 'varchar', length: 20 })
  moneda: string;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
