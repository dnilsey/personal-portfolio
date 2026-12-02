import { ApiProperty } from '@nestjs/swagger';
import type { FocusAreaResponse, SkillSummary } from '@portfolio/types';

export class SkillSummaryDto implements SkillSummary {
  @ApiProperty({ example: 'Next.js' })
  name: string;

  @ApiProperty({ example: 'nextjs' })
  slug: string;
}

export class FocusAreaResponseDto implements FocusAreaResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Build' })
  title: string;

  @ApiProperty({
    example:
      'Web and mobile apps with a focus on performance, responsive, cross-device UI, and unit, integration, and end-to-end testing.',
  })
  description: string;

  @ApiProperty({ example: 0 })
  sortOrder: number;

  @ApiProperty({
    type: [SkillSummaryDto],
    description: 'Skills on this card, in chip order',
  })
  skills: SkillSummaryDto[];
}
