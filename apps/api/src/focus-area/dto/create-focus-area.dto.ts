import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsString,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateFocusAreaRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';

export class CreateFocusAreaDto implements CreateFocusAreaRequest {
  @ApiProperty({ example: 'Build' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({
    example:
      'Web and mobile apps with a focus on performance, responsive, cross-device UI, and unit, integration, and end-to-end testing.',
  })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  description: string;

  @ApiPropertyOptional({
    example: 0,
    default: 0,
    description: 'Card order, lowest first',
  })
  // Not @IsOptional(), which would also allow null.
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
