import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import {
  DeviceEntity,
  DeviceStatus,
} from './entities/device.entity/device.entity';

import { CreateDeviceDto } from './dto/create-device.dto/create-device.dto';

@Injectable()
export class DevicesService {
  constructor(
    @InjectRepository(DeviceEntity)
    private readonly deviceRepository: Repository<DeviceEntity>,
  ) {}

  async create(createDeviceDto: CreateDeviceDto) {
    const existingDevice = await this.deviceRepository.findOne({
      where: { serialNumber: createDeviceDto.serialNumber },
    });

    if (existingDevice) {
      throw new ConflictException('Serial number already exists');
    }

    const device = this.deviceRepository.create({
      ...createDeviceDto,
      status: DeviceStatus.PENDING,
    });

    return this.deviceRepository.save(device);
  }

  async findAll() {
    return this.deviceRepository.find();
  }

  async remove(id: number) {
    const device = await this.deviceRepository.findOne({
      where: { id },
    });

    if (!device) {
      throw new NotFoundException('Device not found');
    }

    await this.deviceRepository.remove(device);

    return { message: 'Device deleted successfully' };
  }
}