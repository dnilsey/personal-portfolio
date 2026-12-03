import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsDateString,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  ValidateIf,
} from 'class-validator';
import type { CreateExperienceRequest } from '@portfolio/types';
import { Trim, TrimToUndefined } from '../../common/transforms';

const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

export class CreateExperienceDto implements CreateExperienceRequest {
  @ApiProperty({ example: 'Senior Frontend Developer – Team Lead' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiPropertyOptional({ example: 'GSS Lab Inc.' })
  @TrimToUndefined()
  @IsOptional()
  @IsString()
  @MaxLength(100)
  company?: string;

  @ApiProperty({
    example:
      'Lead development of web and mobile applications using Next.js and React.',
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description: string;

  @ApiProperty({ example: '2023-01-01', description: 'YYYY-MM-DD' })
  @Matches(DATE_ONLY, { message: 'startDate must be YYYY-MM-DD' })
  @IsDateString({ strict: true })
  startDate: string;

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: '2024-06-30',
    description: 'YYYY-MM-DD. Leave out or send null for the current role.',
  })
  @IsOptional()
  @Matches(DATE_ONLY, { message: 'endDate must be YYYY-MM-DD' })
  @IsDateString({ strict: true })
  endDate?: string | null;

  @ApiPropertyOptional({
    example: true,
    default: false,
    description: 'Counted by the "Team lead roles" stat',
  })
  // Not @IsOptional(), which would also allow null.
  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isLeadership?: boolean;
}
