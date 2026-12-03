import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateSkillAreaRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';

export class CreateSkillAreaDto implements CreateSkillAreaRequest {
  @ApiProperty({ example: 'front-end' })
  @Trim()
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase words joined by hyphens',
  })
  slug: string;

  @ApiProperty({ example: 'Front end' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  label: string;

  @ApiProperty({ example: 'My main focus: fast, accessible interfaces.' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @ApiPropertyOptional({
    example: false,
    default: false,
    description: 'Shows the "Main focus" badge',
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsBoolean()
  isPrimary?: boolean;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Area order, lowest first',
  })
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
