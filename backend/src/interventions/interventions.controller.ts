
import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
} from '@nestjs/common';

import { Request } from 'express';

import { InterventionsService } from './interventions.service';

import { CreateInterventionDto } from './dto/create-intervention.dto/create-intervention.dto';

import { JwtAuthGuard } from '../auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles/roles.guard';
import { Roles } from '../auth/decorators/roles/roles.decorator';
import { UserRole } from '../users/entities/user.entity';

interface AuthenticatedRequest extends Request {
  user: {
    id: number;
    role: UserRole;
  };
}

@Controller('interventions')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InterventionsController {
  constructor(
    private readonly interventionsService: InterventionsService,
  ) {}

  @Post()
  @Roles(UserRole.TECH)
  create(
    @Body() dto: CreateInterventionDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.interventionsService.create(
      dto,
      req.user.id,
    );
  }
}
