
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';

import { InterventionEntity } from '../../../interventions/entities/intervention.entity/intervention.entity';

export enum DeviceStatus {
  PENDING = 'PENDING',
  REPAIRING = 'REPAIRING',
  READY = 'READY',
}

export enum DeviceGrade {
  A = 'A',
  B = 'B',
  C = 'C',
  NONE = 'NONE',
}

@Entity('devices')
export class DeviceEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  serialNumber!: string;

  @Column()
  brand!: string;

  @Column()
  model!: string;

  @Column({
    type: 'enum',
    enum: DeviceStatus,
    default: DeviceStatus.PENDING,
  })
  status!: DeviceStatus;

  @Column({
    type: 'enum',
    enum: DeviceGrade,
    default: DeviceGrade.NONE,
  })
  grade!: DeviceGrade;

  @OneToMany(
    () => InterventionEntity,
    (intervention) => intervention.device,
  )
  interventions!: InterventionEntity[];
}
