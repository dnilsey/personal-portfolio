import type { LoginResponse } from '@portfolio/types';

export class LoginResponseDto implements LoginResponse {
  /** Paste this into Swagger's Authorize button */
  accessToken: string;
  /** Seconds until the token expires */
  expiresIn: number;
}
