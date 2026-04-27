import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { MUNICIPIO, PROVINCIA } from '../enums/dpa.enum';
import { PuntoVenta } from './punto-venta.entity';
import { Operador } from './operador.entity';

@Entity('peajes')
export class Peaje {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  nombre: string;

  @Column()
  codigo: string;

  @Column()
  direccion: string;

  @Column({
    type: 'enum',
    enum: PROVINCIA,
  })
  provincia: PROVINCIA;

  @Column({
    type: 'enum',
    enum: MUNICIPIO,
  })
  municipio: MUNICIPIO;

  @Column()
  telefono: string;

  @Column()
  nit: number;

  @Column()
  banco_cup: string;

  @Column()
  titular_cup: string;

  @Column()
  cuenta_cup: string;

  @Column()
  banco_div: string;

  @Column()
  titular_div: string;

  @Column()
  cuenta_div: string;

  @Column()
  registro_comercial: string;

  @Column()
  registro_mercantil: string;

  @Column({ default: true })
  visible: boolean;

  @OneToMany(() => PuntoVenta, (puntoVenta) => puntoVenta.peaje)
  puntosVenta: PuntoVenta[];

  @OneToMany(() => Operador, (operador) => operador.peaje)
  operadores: Operador[];
}
