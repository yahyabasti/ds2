
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { InterventionEntity } from '../../interventions/entities/intervention.entity/intervention.entity';

export enum UserRole {
  ADMIN = 'ADMIN',
  TECH = 'TECH',
}

@Entity('users')
export class UserEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  email!: string;

  @Column()
  username!: string;

  @Column()
  password!: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.TECH,
  })
  role!: UserRole;

  @OneToMany(
    () => InterventionEntity,
    (intervention) => intervention.technician,
  )
  interventions!: InterventionEntity[];
}
