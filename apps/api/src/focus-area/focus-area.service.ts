import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFocusAreaDto } from './dto/create-focus-area.dto';
import { FocusAreaResponseDto } from './dto/focus-area-response.dto';
import { UpdateFocusAreaDto } from './dto/update-focus-area.dto';

// What the response needs: the card and its skills, in chip order.
const FOCUS_AREA_SELECT = {
  id: true,
  title: true,
  description: true,
  sortOrder: true,
  skills: {
    select: { name: true, slug: true },
    orderBy: [{ focusSortOrder: 'asc' }, { id: 'asc' }],
  },
} satisfies Prisma.FocusAreaSelect;

@Injectable()
export class FocusAreaService {
  constructor(private readonly prisma: PrismaService) {}

  getFocusAreas(): Promise<FocusAreaResponseDto[]> {
    return this.prisma.focusArea.findMany({
      select: FOCUS_AREA_SELECT,
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
  }

  createFocusArea(dto: CreateFocusAreaDto): Promise<FocusAreaResponseDto> {
    return this.prisma.focusArea.create({
      data: dto,
      select: FOCUS_AREA_SELECT,
    });
  }

  async updateFocusArea(
    id: number,
    dto: UpdateFocusAreaDto,
  ): Promise<FocusAreaResponseDto> {
    try {
      return await this.prisma.focusArea.update({
        where: { id },
        data: dto,
        select: FOCUS_AREA_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Focus area not found');
      }

      throw error;
    }
  }
}
