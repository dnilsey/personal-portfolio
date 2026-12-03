import { ApiProperty } from '@nestjs/swagger';
import type { ProjectCategory, ProjectResponse } from '@portfolio/types';
import { ImageDto } from '../../profile/dto/profile-response.dto';

export class ProjectResponseDto implements ProjectResponse {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'space-reserve' })
  slug: string;

  @ApiProperty({ example: 'Space Reserve' })
  title: string;

  @ApiProperty({ example: 'One sentence about the project.' })
  summary: string;

  @ApiProperty({
    enum: ['WEB', 'MOBILE', 'FULL_STACK', 'PERSONAL'],
    isArray: true,
    example: ['WEB', 'MOBILE'],
  })
  categories: ProjectCategory[];

  @ApiProperty({ example: 2024 })
  year: number;

  @ApiProperty({ example: 'Team lead' })
  role: string;

  @ApiProperty({ type: [String], example: ['Next.js', 'TypeScript'] })
  tech: string[];

  @ApiProperty({
    type: String,
    nullable: true,
    example: 'https://www.space-reserve.jp',
  })
  liveUrl: string | null;

  @ApiProperty({ example: false })
  featured: boolean;

  @ApiProperty({ type: ImageDto, nullable: true })
  image: ImageDto | null;
}
