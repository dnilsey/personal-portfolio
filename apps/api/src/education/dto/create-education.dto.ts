import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateEducationRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';

export class CreateEducationDto implements CreateEducationRequest {
  @ApiProperty({ example: 'BS Computer Science' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  degree: string;

  @ApiProperty({ example: 'De La Salle University – Dasmariñas' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  school: string;

  @ApiPropertyOptional({ type: Number, nullable: true, example: 2015 })
  @IsOptional()
  @IsInt()
  @Min(1950)
  @Max(2100)
  startYear?: number | null;

  @ApiPropertyOptional({ type: Number, nullable: true, example: 2019 })
  @IsOptional()
  @IsInt()
  @Min(1950)
  @Max(2100)
  endYear?: number | null;

  @ApiPropertyOptional({ example: 0, default: 0 })
  // Not @IsOptional(), which would also allow null.
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
