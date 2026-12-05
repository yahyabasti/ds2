
import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsPositive,
  IsArray,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';

import { Type } from 'class-transformer';

export class InterventionSparePartDto {
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  id: number;

  @Type(() => Number)
  @IsInt()
  @IsPositive()
  quantity: number;
}

export class CreateInterventionDto {
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  deviceId: number;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => InterventionSparePartDto)
  spareParts: InterventionSparePartDto[];
}
