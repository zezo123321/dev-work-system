import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterVolunteerDto, ReviewVolunteerDto } from './dto/volunteer.dto';
import { Role, VolunteerStatus } from '@prisma/client';

@Injectable()
export class VolunteersService {
  constructor(private prisma: PrismaService) {}

  async register(dto: RegisterVolunteerDto) {
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    // Create user and volunteer profile in transaction
    const result = await this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: dto.email,
          password: hashedPassword,
          role: Role.VOLUNTEER,
        },
      });

      const profile = await tx.volunteerProfile.create({
        data: {
          userId: user.id,
          fullName: dto.fullName,
          phone: dto.phone,
          status: VolunteerStatus.PENDING,
        },
      });

      return { user, profile };
    });

    return {
      id: result.user.id,
      email: result.user.email,
      fullName: result.profile.fullName,
      status: result.profile.status,
      createdAt: result.profile.createdAt,
    };
  }

  async findAllPending() {
    return this.prisma.volunteerProfile.findMany({
      where: { status: VolunteerStatus.PENDING },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findAll() {
    return this.prisma.volunteerProfile.findMany({
      include: {
        user: {
          select: {
            id: true,
            email: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async review(id: string, dto: ReviewVolunteerDto) {
    return this.prisma.volunteerProfile.update({
      where: { id },
      data: {
        status: dto.status as VolunteerStatus,
      },
      include: {
        user: {
          select: {
            email: true,
          },
        },
      },
    });
  }
}
