import { ApiProperty } from '@nestjs/swagger';
import type { SkillAreaResponse } from '@portfolio/types';

export class SkillAreaResponseDto implements SkillAreaResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'front-end' })
  slug: string;

  @ApiProperty({ example: 'Front end' })
  label: string;

  @ApiProperty({ example: 'My main focus: fast, accessible interfaces.' })
  description: string;

  @ApiProperty({ example: false })
  isPrimary: boolean;

  @ApiProperty({ example: 0 })
  sortOrder: number;
}
