import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('vehiculos')
export class Vehiculo {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 100, unique: true })
  nombre: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 20, unique: true })
  codigo: string;

  @Column({ type: 'numeric' /* , precision: 10, scale: 2 */ })
  tasa: number;

  @Column({ type: 'int' })
  nomenclador: number;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
