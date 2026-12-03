import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEducationDto } from './dto/create-education.dto';
import { EducationResponseDto } from './dto/education-response.dto';
import { UpdateEducationDto } from './dto/update-education.dto';

@Injectable()
export class EducationService {
  constructor(private readonly prisma: PrismaService) {}

  getEducation(): Promise<EducationResponseDto[]> {
    return this.prisma.education.findMany({
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
  }

  async createEducation(
    dto: CreateEducationDto,
  ): Promise<EducationResponseDto> {
    assertYearOrder(dto.startYear, dto.endYear);
    return this.prisma.education.create({ data: dto });
  }

  async updateEducation(
    id: number,
    dto: UpdateEducationDto,
  ): Promise<EducationResponseDto> {
    const existing = await this.prisma.education.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException('Education not found');
    }

    assertYearOrder(
      dto.startYear === undefined ? existing.startYear : dto.startYear,
      dto.endYear === undefined ? existing.endYear : dto.endYear,
    );
    return this.prisma.education.update({ where: { id }, data: dto });
  }
}

function assertYearOrder(
  startYear: number | null | undefined,
  endYear: number | null | undefined,
): void {
  if (startYear != null && endYear != null && endYear < startYear) {
    throw new BadRequestException('endYear must not be before startYear');
  }
}
