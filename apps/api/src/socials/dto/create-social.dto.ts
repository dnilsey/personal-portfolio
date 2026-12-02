import { IsInt, IsOptional, IsUrl, MaxLength, Min } from 'class-validator';
import { IsEnum } from 'class-validator';
import type { CreateSocialRequest } from '@portfolio/types';
import { SocialPlatform } from '../../generated/prisma/client';

export class CreateSocialDto implements CreateSocialRequest {
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @IsUrl({
    protocols: ['https'],
    require_protocol: true,
  })
  @MaxLength(120)
  url: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
