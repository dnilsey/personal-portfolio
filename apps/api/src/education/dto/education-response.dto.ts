import { ApiProperty } from '@nestjs/swagger';
import type { EducationResponse } from '@portfolio/types';

export class EducationResponseDto implements EducationResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'BS Computer Science' })
  degree: string;

  @ApiProperty({ example: 'De La Salle University – Dasmariñas' })
  school: string;

  @ApiProperty({ type: Number, nullable: true, example: 2015 })
  startYear: number | null;

  @ApiProperty({ type: Number, nullable: true, example: 2019 })
  endYear: number | null;

  @ApiProperty({ example: 0 })
  sortOrder: number;
}
