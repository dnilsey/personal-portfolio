import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsEnum,
  IsIn,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateSkillRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';
import { SkillLevel } from '../../generated/prisma/client';

const DEMOS = ['theme', 'performance', 'search'];

export class CreateSkillDto implements CreateSkillRequest {
  @ApiProperty({ example: 'nextjs' })
  @Trim()
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase words joined by hyphens',
  })
  slug: string;

  @ApiProperty({ example: 'Next.js' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ enum: SkillLevel, example: 'EXPERT' })
  @IsEnum(SkillLevel)
  level: SkillLevel;

  @ApiProperty({ example: 5 })
  @IsInt()
  @Min(0)
  @Max(60)
  years: number;

  @ApiProperty({
    example: 'Production apps using server and client components.',
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  summary: string;

  @ApiProperty({
    type: [String],
    example: ['Choose between static, server, and client rendering per page'],
  })
  @Transform(({ value }: { value: unknown }) =>
    Array.isArray(value)
      ? value.map((item: unknown) =>
          typeof item === 'string' ? item.trim() : item,
        )
      : value,
  )
  @IsArray()
  @ArrayMaxSize(10)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  @MaxLength(300, { each: true })
  highlights: string[];

  @ApiPropertyOptional({ enum: DEMOS, nullable: true, example: null })
  @IsOptional()
  @IsIn(DEMOS)
  demo?: string | null;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Order within its skill area',
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiProperty({ example: 1, description: 'Skill area (skills page)' })
  @IsInt()
  @Min(1)
  areaId: number;

  @ApiPropertyOptional({
    type: Number,
    nullable: true,
    example: 1,
    description: 'What I do card, or null for none',
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  focusAreaId?: number | null;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Chip order on the What I do card',
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  focusSortOrder?: number;
}
