import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('ClinicaVeterinaria')
export class ClinicaVeterinaria {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;
}
