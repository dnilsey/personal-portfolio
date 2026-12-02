import {
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  Min,
} from 'class-validator';
import { IsEnum } from 'class-validator';
import { SocialPlatform } from '../../generated/prisma/client';

export class UpdateSocialDto {
  @IsOptional()
  @IsEnum(SocialPlatform)
  platform: SocialPlatform;

  @IsOptional()
  @IsString()
  @IsUrl()
  @MaxLength(120)
  url: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  sortOrder?: number;
}
