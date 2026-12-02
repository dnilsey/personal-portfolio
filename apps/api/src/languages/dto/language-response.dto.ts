import { ApiProperty } from '@nestjs/swagger';
import type { LanguageProficiency, LanguageResponse } from '@portfolio/types';

export class LanguageResponseDto implements LanguageResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'English' })
  name: string;

  @ApiProperty({
    enum: ['NATIVE', 'FLUENT', 'PROFESSIONAL', 'CONVERSATIONAL'],
    example: 'PROFESSIONAL',
  })
  proficiency: LanguageProficiency;

  @ApiProperty({ example: 0 })
  sortOrder: number;
}
