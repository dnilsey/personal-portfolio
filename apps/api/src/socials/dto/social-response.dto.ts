import { ApiProperty } from '@nestjs/swagger';
import type { SocialPlatform, SocialResponse } from '@portfolio/types';

export class SocialResponseDto implements SocialResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ enum: ['GITHUB', 'LINKEDIN'], example: 'LINKEDIN' })
  platform: SocialPlatform;

  @ApiProperty({ example: 'https://www.linkedin.com/nilseydiaz' })
  url: string;

  @ApiProperty({ example: 1 })
  sortOrder: number;
}
