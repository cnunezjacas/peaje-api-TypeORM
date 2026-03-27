import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { CATEGORIA_CLIENTE } from '../enums/cliente.enum';
import { MUNICIPIO, PROVINCIA } from '../enums/dpa.enum';

@Entity('clientes')
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'enum',
    enum: CATEGORIA_CLIENTE,
  })
  categoria: CATEGORIA_CLIENTE;

  @Column({ unique: true })
  codigo: string;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  siglas: string;

  @Column({ nullable: true })
  organismo: string;

  @Column({ nullable: true })
  id_tributaria: string;

  @Column({ nullable: true })
  banco_cup: string;

  @Column({ nullable: true })
  titular_cup: string;

  @Column({ nullable: true })
  cuenta_cup: string;

  @Column({ nullable: true })
  banco_div: string;

  @Column({ nullable: true })
  titular_div: string;

  @Column({ nullable: true })
  cuenta_div: string;

  @Column({ nullable: true })
  registro_comercial: string;

  @Column({ nullable: true })
  registro_mercantil: string;

  @Column('text', { array: true, default: [] })
  telefonos: string[];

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
  direccion: string;

  @Column({ default: true })
  visible: boolean;
}
