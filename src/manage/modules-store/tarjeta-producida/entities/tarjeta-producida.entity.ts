import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Moneda } from '../../../modules-nomenclator/moneda/entities/moneda.entity';
import { ModeloTarjeta } from '../enums/modelo-tarjeta.enum';
import { CategoriaTarjeta } from '../enums/categoria-tarjeta.enum';

@Entity('tarjetas_producidas')
export class TarjetaProducida {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 50, unique: true })
  codigo: string;

  @Column({ type: 'varchar', length: 200 })
  descripcion: string;

  @Column({
    type: 'enum',
    enum: ModeloTarjeta,
  })
  modelo: ModeloTarjeta;

  @Column({
    type: 'enum',
    enum: CategoriaTarjeta,
  })
  categoria: CategoriaTarjeta;

  @Column({ type: 'numeric', precision: 14, scale: 2, default: 0 })
  balance: number;

  @Column({
    name: 'precio_venta',
    type: 'numeric',
    precision: 14,
    scale: 2,
    default: 0,
  })
  precio_venta: number;

  @ManyToOne(() => Moneda, { nullable: false, eager: true })
  @JoinColumn({ name: 'moneda_id' })
  moneda: Moneda;

  @Column({ name: 'moneda_id' })
  moneda_id: string;

  @Column({ type: 'varchar', length: 500, nullable: true })
  anverso: string | null;

  @Column({
    name: 'fichero_chip',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  fichero_chip: string | null;

  @Column({ type: 'varchar', length: 20, nullable: true })
  bin: string | null;

  @Column({ type: 'boolean', default: false })
  expira: boolean;

  @Column({ name: 'mostrar_moneda', type: 'boolean', default: false })
  mostrar_moneda: boolean;

  @Column({ type: 'boolean', default: false })
  importe: boolean;

  @Column({ type: 'boolean', default: false })
  sam: boolean;

  @Column({ type: 'boolean', default: true })
  visible: boolean;

  @CreateDateColumn({ name: 'created_at' })
  created_at: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updated_at: Date;
}
