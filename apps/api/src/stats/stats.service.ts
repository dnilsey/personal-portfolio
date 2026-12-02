import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StatsResponseDto } from './dto/stats-response.dto';

@Injectable()
export class StatsService {
  constructor(private readonly prisma: PrismaService) {}

  async getStats(): Promise<StatsResponseDto> {
    const [experience, teamLeadRoles, projectCount, productionAppsShipped] =
      await Promise.all([
        this.prisma.experience.aggregate({
          _count: { _all: true },
          _min: { startDate: true },
        }),
        this.prisma.experience.count({
          where: { title: { contains: 'lead', mode: 'insensitive' } },
        }),
        this.prisma.project.count(),
        this.prisma.project.count({
          where: { published: true, category: { not: 'PERSONAL' } },
        }),
      ]);

    const firstStart = experience._min.startDate;
    const hasExperience = experience._count._all > 0;
    const hasProjects = projectCount > 0;

    return {
      yearsBuildingSoftware: firstStart ? wholeYearsSince(firstStart) : null,
      teamLeadRoles: hasExperience ? teamLeadRoles : null,
      productionAppsShipped: hasProjects ? productionAppsShipped : null,
    };
  }
}

// Full years between `start` and today, e.g. 2019-03-01 -> 2026-02-28 is 6.
export function wholeYearsSince(start: Date, today = new Date()): number {
  let years = today.getUTCFullYear() - start.getUTCFullYear();
  const beforeAnniversary =
    today.getUTCMonth() < start.getUTCMonth() ||
    (today.getUTCMonth() === start.getUTCMonth() &&
      today.getUTCDate() < start.getUTCDate());
  if (beforeAnniversary) years -= 1;
  return Math.max(years, 0);
}
