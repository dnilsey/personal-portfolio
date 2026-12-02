import type { CreateImageRequest } from '@portfolio/types';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateImageDto implements CreateImageRequest {
  /** Describes the image for screen readers, e.g. "Portrait of Nilsey Diaz" */
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  alt: string;
}
