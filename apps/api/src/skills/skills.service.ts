import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillDto } from './dto/create-skill.dto';
import { SkillResponseDto } from './dto/skill-response.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillsService {
  constructor(private readonly prisma: PrismaService) {}

  getSkills(): Promise<SkillResponseDto[]> {
    return this.prisma.skill.findMany({
      orderBy: [
        { area: { sortOrder: 'asc' } },
        { areaId: 'asc' },
        { sortOrder: 'asc' },
        { id: 'asc' },
      ],
    });
  }

  async createSkill(dto: CreateSkillDto): Promise<SkillResponseDto> {
    try {
      return await this.prisma.skill.create({ data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async updateSkill(
    id: number,
    dto: UpdateSkillDto,
  ): Promise<SkillResponseDto> {
    try {
      return await this.prisma.skill.update({ where: { id }, data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }
}

// Known Prisma errors become HTTP errors; anything else is passed on.
function toHttpError(error: unknown): unknown {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return new ConflictException('This slug or name is already used');
      case 'P2003':
        return new BadRequestException(
          'That skill area or focus area does not exist',
        );
      case 'P2025':
        return new NotFoundException('Skill not found');
    }
  }
  return error;
}
