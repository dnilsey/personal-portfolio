import type { UploadedImageResponse } from '@portfolio/types';

export class ImageResponseDto implements UploadedImageResponse {
  /** Use this as portraitId or aboutImageId in PATCH /profile */
  id: number;
  url: string;
  alt: string;
}
