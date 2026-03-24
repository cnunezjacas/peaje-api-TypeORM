import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('oauth_clients')
export class OAuthClient {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  clientId: string;

  @Column({ select: false })
  clientSecret: string;

  @Column({ type: 'simple-array' })
  redirectUris: string[];

  @Column({ type: 'simple-array' })
  grants: string[];

  @Column({ type: 'simple-array', nullable: true })
  scopes: string[];

  @Column()
  name: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
