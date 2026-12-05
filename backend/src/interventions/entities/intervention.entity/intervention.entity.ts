
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
} from 'typeorm';

import { UserEntity } from '../../../users/entities/user.entity';
import { DeviceEntity } from '../../../devices/entities/device.entity/device.entity';
import { SparePart } from '../../../parts/entities/spare-part.entity';

@Entity('interventions')
export class InterventionEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @CreateDateColumn()
  date!: Date;

  @Column()
  description!: string;

  @ManyToOne(
    () => DeviceEntity,
    (device) => device.interventions,
    { nullable: false },
  )
  device!: DeviceEntity;

  @ManyToOne(
    () => UserEntity,
    (user) => user.interventions,
    { nullable: false },
  )
  technician!: UserEntity;

  @ManyToMany(() => SparePart)
  @JoinTable()
  spareParts!: SparePart[];
}
