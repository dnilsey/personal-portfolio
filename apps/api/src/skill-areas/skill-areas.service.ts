import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSkillAreaDto } from './dto/create-skill-area.dto';
import { SkillAreaResponseDto } from './dto/skill-area-response.dto';
import { UpdateSkillAreaDto } from './dto/update-skill-area.dto';

@Injectable()
export class SkillAreasService {
  constructor(private readonly prisma: PrismaService) {}

  getSkillAreas(): Promise<SkillAreaResponseDto[]> {
    return this.prisma.skillArea.findMany({
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
  }

  async createSkillArea(
    dto: CreateSkillAreaDto,
  ): Promise<SkillAreaResponseDto> {
    try {
      return await this.prisma.skillArea.create({ data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async updateSkillArea(
    id: number,
    dto: UpdateSkillAreaDto,
  ): Promise<SkillAreaResponseDto> {
    try {
      return await this.prisma.skillArea.update({ where: { id }, data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }
}

function toHttpError(error: unknown): unknown {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return new ConflictException('This slug is already used');
      case 'P2025':
        return new NotFoundException('Skill area not found');
    }
  }
  return error;
}
