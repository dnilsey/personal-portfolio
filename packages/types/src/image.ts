export type ImageResponse = {
  src: string;
  alt: string;
  blurDataURL?: string;
};

export interface CreateImageRequest {
  alt: string;
}

export interface UploadedImageResponse {
  id: number;
  url: string;
  alt: string;
}
