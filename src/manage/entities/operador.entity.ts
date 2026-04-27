import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { RolOperador } from '../enums/rol-operador.enum';
import { EstadoOperador } from '../enums/estado-operador.enum';
import { Peaje } from './peaje.entity';

@Entity('operadores')
export class Operador {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column({
    type: 'enum',
    enum: RolOperador,
  })
  rol: RolOperador;

  @Column({
    type: 'enum',
    enum: EstadoOperador,
    default: EstadoOperador.ACTIVO,
  })
  estado: EstadoOperador;

  @Column()
  codigo: string;

  @ManyToOne(() => Peaje, (peaje) => peaje.operadores)
  peaje: Peaje;

  @Column({ default: true })
  visible: boolean;
}
