import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
} from 'typeorm';
import { CostoTarjetaBlanca } from './costo-tarjeta-blanca.entity';

@Entity('tarjetas_blancas')
export class TarjetaBlanca {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 200 })
  descripcion: string;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: 0 })
  balance: number;

  @Column({ type: 'boolean', default: false })
  sam: boolean;

  @OneToMany(() => CostoTarjetaBlanca, (costo) => costo.tarjeta_blanca, {
    cascade: true,
    eager: true,
  })
  costos: CostoTarjetaBlanca[];

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}