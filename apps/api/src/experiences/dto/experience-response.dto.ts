import { ApiProperty } from '@nestjs/swagger';
import type { ExperienceResponse } from '@portfolio/types';

export class ExperienceResponseDto implements ExperienceResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Front-End Team Lead' })
  title: string;

  @ApiProperty({ type: String, nullable: true, example: 'GSS Lab' })
  company: string | null;

  @ApiProperty({
    example: 'Lead a front-end team building web and mobile products.',
  })
  description: string;

  @ApiProperty({ example: '2023-01-01', description: 'YYYY-MM-DD' })
  startDate: string;

  @ApiProperty({
    type: String,
    nullable: true,
    example: null,
    description: 'YYYY-MM-DD, or null for the current role',
  })
  endDate: string | null;

  @ApiProperty({
    example: true,
    description: 'Counted by the "Team lead roles" stat',
  })
  isLeadership: boolean;
}
