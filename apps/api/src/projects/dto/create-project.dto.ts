import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  Max,
  MaxLength,
  Min,
  ValidateIf,
} from 'class-validator';
import type { CreateProjectRequest } from '@portfolio/types';
import { Trim } from '../../common/transforms';
import { ProjectCategory } from '../../generated/prisma/client';

// Unlike @IsOptional(), this still rejects null.
const IfSent = () => ValidateIf((_, value) => value !== undefined);

export class CreateProjectDto implements CreateProjectRequest {
  @ApiProperty({ example: 'space-reserve' })
  @Trim()
  @IsString()
  @MaxLength(100)
  @Matches(/^[a-z0-9]+(-[a-z0-9]+)*$/, {
    message: 'slug must be lowercase words joined by hyphens',
  })
  slug: string;

  @ApiProperty({ example: 'Space Reserve' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title: string;

  @ApiProperty({ example: 'One sentence about the project.' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(500)
  summary: string;

  @ApiProperty({
    enum: ProjectCategory,
    isArray: true,
    example: ['WEB', 'MOBILE'],
  })
  @IsArray()
  @ArrayNotEmpty()
  @ArrayUnique()
  @IsEnum(ProjectCategory, { each: true })
  categories: ProjectCategory[];

  @ApiProperty({ example: 2024 })
  @IsInt()
  @Min(2000)
  @Max(2100)
  year: number;

  @ApiProperty({ example: 'Team lead' })
  @Trim()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  role: string;

  @ApiProperty({
    type: [String],
    example: ['Next.js', 'TypeScript'],
    description: 'Exact skill names',
  })
  @Transform(({ value }: { value: unknown }) =>
    Array.isArray(value)
      ? value.map((item: unknown) =>
          typeof item === 'string' ? item.trim() : item,
        )
      : value,
  )
  @IsArray()
  @ArrayMaxSize(20)
  @IsString({ each: true })
  @IsNotEmpty({ each: true })
  @MaxLength(50, { each: true })
  tech: string[];

  @ApiPropertyOptional({
    type: String,
    nullable: true,
    example: 'https://www.space-reserve.jp',
  })
  @IsOptional()
  @IsUrl({ protocols: ['https'], require_protocol: true })
  @MaxLength(300)
  liveUrl?: string | null;

  @ApiPropertyOptional({ example: false, default: false })
  @IfSent()
  @IsBoolean()
  featured?: boolean;

  @ApiPropertyOptional({
    example: true,
    default: true,
    description: 'Drafts (false) are not listed or counted in the stats',
  })
  @IfSent()
  @IsBoolean()
  published?: boolean;

  @ApiPropertyOptional({ example: 0, default: 0 })
  @IfSent()
  @IsInt()
  @Min(0)
  sortOrder?: number;

  @ApiPropertyOptional({ type: Number, nullable: true, example: null })
  @IsOptional()
  @IsInt()
  @Min(1)
  imageId?: number | null;
}
