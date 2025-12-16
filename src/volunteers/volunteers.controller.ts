import { Controller, Get, Post, Body, Patch, Param, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { VolunteersService } from './volunteers.service';
import { RegisterVolunteerDto, ReviewVolunteerDto } from './dto/volunteer.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('volunteers')
export class VolunteersController {
  constructor(private volunteersService: VolunteersService) {}

  @Post('register')
  register(@Body() dto: RegisterVolunteerDto) {
    return this.volunteersService.register(dto);
  }

  @Get('pending')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.EXECUTIVE_DIRECTOR, Role.DEPARTMENT_HEAD)
  findPending() {
    return this.volunteersService.findAllPending();
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.EXECUTIVE_DIRECTOR, Role.DEPARTMENT_HEAD)
  findAll() {
    return this.volunteersService.findAll();
  }

  @Patch(':id/review')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.SUPER_ADMIN, Role.EXECUTIVE_DIRECTOR, Role.DEPARTMENT_HEAD)
  review(@Param('id') id: string, @Body() dto: ReviewVolunteerDto) {
    return this.volunteersService.review(id, dto);
  }
}
