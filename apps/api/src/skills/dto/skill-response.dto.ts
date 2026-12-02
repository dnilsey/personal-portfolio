import { ApiProperty } from '@nestjs/swagger';
import type { SkillLevel, SkillResponse } from '@portfolio/types';

export class SkillResponseDto implements SkillResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'nextjs' })
  slug: string;

  @ApiProperty({ example: 'Next.js' })
  name: string;

  @ApiProperty({
    enum: ['EXPERT', 'ADVANCED', 'PROFICIENT'],
    example: 'EXPERT',
  })
  level: SkillLevel;

  @ApiProperty({ example: 5 })
  years: number;

  @ApiProperty({
    example: 'Production apps using server and client components.',
  })
  summary: string;

  @ApiProperty({
    type: [String],
    example: ['Choose between static, server, and client rendering per page'],
  })
  highlights: string[];

  @ApiProperty({ type: String, nullable: true, example: null })
  demo: string | null;

  @ApiProperty({ example: 0 })
  sortOrder: number;

  @ApiProperty({ example: 1 })
  areaId: number;

  @ApiProperty({ type: Number, nullable: true, example: 1 })
  focusAreaId: number | null;

  @ApiProperty({ example: 0 })
  focusSortOrder: number;
}
