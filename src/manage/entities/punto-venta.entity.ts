import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Peaje } from './peaje.entity';
import { Terminal } from './terminal.entity';

@Entity('puntos_venta')
export class PuntoVenta {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  codigo: string;

  @Column({ nullable: true })
  descripcion: string;

  @Column()
  ip_caja: string;

  @Column()
  ip_barrera: string;

  @Column({ default: true })
  visible: boolean;

  @ManyToOne(() => Peaje, (peaje) => peaje.puntosVenta, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'peaje_id' })
  peaje: Peaje;

  @Column()
  peaje_id: string;

  @OneToMany(() => Terminal, (terminal) => terminal.puntoVenta)
  terminales: Terminal[];
}
