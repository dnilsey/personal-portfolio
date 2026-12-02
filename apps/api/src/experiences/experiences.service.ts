import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ExperienceResponseDto } from './dto/experience-response.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { Experience } from '../generated/prisma/client';

@Injectable()
export class ExperiencesService {
  constructor(private readonly prisma: PrismaService) {}

  async getExperiences(): Promise<ExperienceResponseDto[]> {
    const experiences = await this.prisma.experience.findMany({
      orderBy: [
        { endDate: { sort: 'desc', nulls: 'first' } },
        { startDate: 'desc' },
      ],
    });

    return experiences.map(toExperienceResponse);
  }

  async createExperience(
    dto: CreateExperienceDto,
  ): Promise<ExperienceResponseDto> {
    const startDate = new Date(dto.startDate);
    const endDate = dto.endDate ? new Date(dto.endDate) : null;
    assertDateOrder(startDate, endDate);

    const experience = await this.prisma.experience.create({
      data: { ...dto, startDate, endDate },
    });
    return toExperienceResponse(experience);
  }
}

function assertDateOrder(startDate: Date, endDate: Date | null): void {
  if (endDate && endDate < startDate) {
    throw new BadRequestException('endDate must be on or after startDate');
  }
}

function toDateOnly(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function toExperienceResponse(experience: Experience): ExperienceResponseDto {
  return {
    id: experience.id,
    title: experience.title,
    company: experience.company,
    description: experience.description,
    startDate: toDateOnly(experience.startDate),
    endDate: experience.endDate ? toDateOnly(experience.endDate) : null,
    isLeadership: experience.isLeadership,
  };
}
