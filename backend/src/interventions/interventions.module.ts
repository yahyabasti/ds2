
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from '../auth/auth.module';

import { InterventionsController } from './interventions.controller';
import { InterventionsService } from './interventions.service';

import { InterventionEntity } from './entities/intervention.entity/intervention.entity';
import { DeviceEntity } from '../devices/entities/device.entity/device.entity';
import { UserEntity } from '../users/entities/user.entity';
import { SparePart } from '../parts/entities/spare-part.entity';

@Module({
  imports: [
    AuthModule,
    TypeOrmModule.forFeature([
      InterventionEntity,
      DeviceEntity,
      UserEntity,
      SparePart,
    ]),
  ],
  controllers: [InterventionsController],
  providers: [InterventionsService],
})
export class InterventionsModule {}
