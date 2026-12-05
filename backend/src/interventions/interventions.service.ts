
import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { DataSource } from 'typeorm';

import { InterventionEntity } from './entities/intervention.entity/intervention.entity';
import { CreateInterventionDto } from './dto/create-intervention.dto/create-intervention.dto';

import {
  DeviceEntity,
  DeviceStatus,
} from '../devices/entities/device.entity/device.entity';

import {
  UserEntity,
  UserRole,
} from '../users/entities/user.entity';

import { SparePart } from '../parts/entities/spare-part.entity';

@Injectable()
export class InterventionsService {
  constructor(private readonly dataSource: DataSource) {}

  async create(dto: CreateInterventionDto, technicianId: number) {
    return this.dataSource.transaction(async (manager) => {
      // 1. Verify technician
      const technician = await manager.findOne(UserEntity, {
        where: { id: technicianId },
      });

      if (!technician) {
        throw new NotFoundException('Technician not found');
      }

      if (technician.role !== UserRole.TECH) {
        throw new ForbiddenException(
          'Only technicians can create interventions',
        );
      }

      // 2. Verify device
      const device = await manager.findOne(DeviceEntity, {
        where: { id: dto.deviceId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!device) {
        throw new NotFoundException('Device not found');
      }

      // 3. Group spare part quantities
      const requestedParts = new Map<number, number>();

      for (const item of dto.spareParts) {
        if (
          !Number.isSafeInteger(item.id) ||
          !Number.isSafeInteger(item.quantity) ||
          item.id <= 0 ||
          item.quantity <= 0
        ) {
          throw new BadRequestException(
            'Invalid spare part ID or quantity',
          );
        }

        const currentQuantity = requestedParts.get(item.id) ?? 0;
        const totalQuantity = currentQuantity + item.quantity;

        if (!Number.isSafeInteger(totalQuantity)) {
          throw new BadRequestException('Invalid total quantity');
        }

        requestedParts.set(item.id, totalQuantity);
      }

      // 4. Verify and decrease stock
      const spareParts: SparePart[] = [];

      for (const [partId, quantity] of requestedParts) {
        const part = await manager.findOne(SparePart, {
          where: { id: partId },
          lock: { mode: 'pessimistic_write' },
        });

        if (!part) {
          throw new NotFoundException(
            `Spare part ${partId} not found`,
          );
        }

        if (part.stock < quantity) {
          throw new BadRequestException(
            `Insufficient stock for ${part.name}. Available: ${part.stock}, requested: ${quantity}`,
          );
        }

        part.stock -= quantity;

        await manager.save(SparePart, part);

        spareParts.push(part);
      }

      // 5. Update device status
      device.status = DeviceStatus.REPAIRING;

      await manager.save(DeviceEntity, device);

      // 6. Create intervention
      const intervention = manager.create(InterventionEntity, {
        description: dto.description,
        device,
        technician,
        spareParts,
      });

      // 7. Save intervention
      const savedIntervention = await manager.save(
        InterventionEntity,
        intervention,
      );

      // 8. Return safe response without password
      return {
        id: savedIntervention.id,
        date: savedIntervention.date,
        description: savedIntervention.description,

        device,

        technician: {
          id: technician.id,
          email: technician.email,
          username: technician.username,
          role: technician.role,
        },

        spareParts,
      };
    });
  }
}
