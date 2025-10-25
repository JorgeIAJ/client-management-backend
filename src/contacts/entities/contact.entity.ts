import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Client } from '../../clients/entities/client.entity';

@Entity()
export class Contact {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  position: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @ManyToOne(() => Client, client => client.contacts)
  client: Client;

  @CreateDateColumn()
  createdAt: Date;
}