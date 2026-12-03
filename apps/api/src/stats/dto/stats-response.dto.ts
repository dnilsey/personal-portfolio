import { ApiProperty } from '@nestjs/swagger';
import type { StatsResponse } from '@portfolio/types';

export class StatsResponseDto implements StatsResponse {
  @ApiProperty({
    type: Number,
    nullable: true,
    example: 7,
    description:
      'Whole years since the earliest experience started. Null when there are no experiences.',
  })
  yearsBuildingSoftware: number | null;

  @ApiProperty({
    type: Number,
    nullable: true,
    example: 2,
    description:
      'Experiences marked as leadership roles (isLeadership). Null when there are no experiences.',
  })
  teamLeadRoles: number | null;

  @ApiProperty({
    type: Number,
    nullable: true,
    example: 7,
    description:
      'Published projects that are not personal. Null when there are no projects.',
  })
  productionAppsShipped: number | null;
}
