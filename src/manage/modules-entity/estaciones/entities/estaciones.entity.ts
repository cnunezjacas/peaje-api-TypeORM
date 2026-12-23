import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Provincia } from '../../../modules-nomenclator/provincia/entities/provincia.entity';
import { Municipio } from '../../../modules-nomenclator/municipio/entities/municipio.entity';
import { Cuenta } from '../../cuenta/entities/cuenta.entity';

@Entity('estaciones')
export class Estaciones {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  @Index()
  codigo: string;

  @Column({ type: 'varchar', length: 150 })
  nombre: string;

  @Column({ type: 'varchar', length: 255 })
  direccion: string;

  @ManyToOne(() => Provincia, { nullable: false, eager: true })
  @JoinColumn({ name: 'provincia_id' })
  provincia: Provincia;

  @Column({ name: 'provincia_id' })
  provincia_id: string;

  @ManyToOne(() => Municipio, { nullable: false, eager: true })
  @JoinColumn({ name: 'municipio_id' })
  municipio: Municipio;

  @Column({ name: 'municipio_id' })
  municipio_id: string;

  @Column({ type: 'text', array: true, nullable: true })
  telefonos: string[];

  @Column({ type: 'bigint' })
  nit: number;

  /*   @ManyToOne(() => Cuenta, { nullable: false, eager: true })
  @JoinColumn({ name: 'cuenta_cuc_id' })
  cuentaCuc: Cuenta;

  @Column({ name: 'cuenta_cuc_id' })
  cuenta_cuc_id: string; */

  @ManyToOne(() => Cuenta, { nullable: false, eager: true })
  @JoinColumn({ name: 'cuenta_cup_id' })
  cuentaCup: Cuenta;

  @Column({ name: 'cuenta_cup_id' })
  cuenta_cup_id: string;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updated_at: Date;
}
