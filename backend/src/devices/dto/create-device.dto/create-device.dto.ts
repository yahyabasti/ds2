import {
  IsString,
  IsNotEmpty,
  IsEnum,
} from 'class-validator';

import { DeviceGrade } from '../../entities/device.entity/device.entity';

export class CreateDeviceDto {
  @IsString()
  @IsNotEmpty()
  serialNumber: string;

  @IsString()
  @IsNotEmpty()
  brand: string;

  @IsString()
  @IsNotEmpty()
  model: string;

  @IsEnum(DeviceGrade)
  grade: DeviceGrade;
}