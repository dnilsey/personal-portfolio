import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SocialResponseDto } from './dto/social-response.dto';
import { CreateSocialDto } from './dto/create-social.dto';
import { Prisma, SocialLink } from '../generated/prisma/client';
import { UpdateSocialDto } from './dto/update-social.dto';

@Injectable()
export class SocialService {
  constructor(private readonly prisma: PrismaService) {}

  async createSocial(dto: CreateSocialDto): Promise<SocialResponseDto> {
    try {
      const social = await this.prisma.socialLink.create({
        data: dto,
      });
      return toSocialResponse(social);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This social platform already exists');
      }

      throw error;
    }
  }

  async updateSocial(
    id: number,
    dto: UpdateSocialDto,
  ): Promise<SocialResponseDto> {
    try {
      const social = await this.prisma.socialLink.update({
        where: { id },
        data: dto,
      });
      return toSocialResponse(social);
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Social link not found');
      }

      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('This social platform already exists');
      }

      throw error;
    }
  }
}

// Leave out profileId: there is only one profile, so clients don't need it.
function toSocialResponse({
  id,
  platform,
  url,
  sortOrder,
}: SocialLink): SocialResponseDto {
  return { id, platform, url, sortOrder };
}
