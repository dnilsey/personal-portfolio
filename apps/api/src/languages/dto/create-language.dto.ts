import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateLanguageRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';
import { LanguageProficiency } from '../../generated/prisma/client';

export class CreateLanguageDto implements CreateLanguageRequest {
  @ApiProperty({ example: 'English' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  name: string;

  @ApiProperty({ enum: LanguageProficiency, example: 'PROFESSIONAL' })
  @IsEnum(LanguageProficiency)
  proficiency: LanguageProficiency;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
