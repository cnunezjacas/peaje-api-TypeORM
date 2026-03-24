import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ESTADO_TERMINAL } from '../enums/terminal.enum';
import { PuntoVenta } from './punto-venta.entity';

@Entity('terminales')
export class Terminal {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  no_terminal: string;

  @Column()
  no_inventario: string;

  @Column({
    type: 'enum',
    enum: ESTADO_TERMINAL,
    default: ESTADO_TERMINAL.ACTIVO,
  })
  estado: ESTADO_TERMINAL;

  @Column()
  codigo_acceso: string;

  @Column({ default: true })
  visible: boolean;

  @ManyToOne(() => PuntoVenta, (puntoVenta) => puntoVenta.terminales, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'punto_venta_id' })
  puntoVenta: PuntoVenta;

  @Column()
  punto_venta_id: string;
}
