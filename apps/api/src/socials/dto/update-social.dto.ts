import {
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';
import { IsEnum } from 'class-validator';
import type { UpdateSocialRequest } from '@portfolio/types';
import { SocialPlatform } from '../../generated/prisma/client';

export class UpdateSocialDto implements UpdateSocialRequest {
  @IsOptional()
  @IsEnum(SocialPlatform)
  platform?: SocialPlatform;

  @IsOptional()
  @IsString()
  @IsUrl()
  @MaxLength(120)
  url?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
