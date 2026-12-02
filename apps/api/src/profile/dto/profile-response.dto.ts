import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { ImageResponse, ProfileResponse } from '@portfolio/types';
import { SocialResponseDto } from '../../socials/dto/social-response.dto';

export class ImageDto implements ImageResponse {
  @ApiProperty({
    example: 'https://xyz.supabase.co/storage/v1/object/public/images/me.webp',
  })
  src: string;

  @ApiProperty({ example: 'Portrait of Nilsey Diaz' })
  alt: string;

  @ApiPropertyOptional({
    description: 'Tiny blurred preview shown while loading',
  })
  blurDataURL?: string;
}

export class ProfileResponseDto implements ProfileResponse {
  @ApiProperty({ example: 'Nilsey Diaz' })
  name: string;

  @ApiProperty({ example: "Hello, I'm" })
  greeting: string;

  @ApiProperty({ example: 'Software Engineer & Team Lead' })
  headline: string;

  @ApiProperty()
  bio: string;

  @ApiProperty()
  aboutParagraphs: string[];

  @ApiProperty({ example: 'name@example.com' })
  email: string;

  @ApiProperty({ example: 'Makati City, Metro Manila, Philippines' })
  location: string;

  @ApiProperty({ example: true })
  openToWork: boolean;

  @ApiProperty({ type: ImageDto, nullable: true })
  portrait: ImageDto | null;

  @ApiProperty({ type: [SocialResponseDto] })
  socials: SocialResponseDto[];

  @ApiProperty({ type: ImageDto, nullable: true })
  aboutImage: ImageDto | null;
}
