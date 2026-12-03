import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, SocialLink } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ProfileResponseDto } from './dto/profile-response.dto';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { ImagesService } from '../images/images.service';

// The profile table allows only one row (CHECK id = 1), so every query uses it.
const PROFILE_ID = 1;

type ProfileWithPortrait = Prisma.ProfileGetPayload<{
  include: { portrait: true; aboutImage: true };
}>;

@Injectable()
export class ProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly images: ImagesService,
  ) {}

  async getProfile(): Promise<ProfileResponseDto> {
    const profile = await this.prisma.profile.findUnique({
      where: { id: PROFILE_ID },
      include: { portrait: true, aboutImage: true },
    });

    if (!profile) {
      throw new NotFoundException('Profile has not been set up yet');
    }

    const socials = await this.getSocials();
    return this.toResponse(profile, socials);
  }

  async updateProfile(dto: UpdateProfileDto): Promise<ProfileResponseDto> {
    const before = await this.prisma.profile.findUnique({
      where: { id: PROFILE_ID },
      select: { portraitId: true, aboutImageId: true },
    });
    if (!before) {
      throw new NotFoundException('Profile has not been set up yet');
    }

    let profile: ProfileWithPortrait;
    try {
      profile = await this.prisma.profile.update({
        where: { id: PROFILE_ID },
        data: dto,
        include: { portrait: true, aboutImage: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new BadRequestException('That image does not exist');
      }
      throw error;
    }

    const replaced = [
      before.portraitId !== profile.portraitId ? before.portraitId : null,
      before.aboutImageId !== profile.aboutImageId ? before.aboutImageId : null,
    ];
    for (const id of replaced) {
      if (id !== null) {
        await this.images.deleteIfUnused(id);
      }
    }

    const socials = await this.getSocials();
    return this.toResponse(profile, socials);
  }

  private getSocials(): Promise<SocialLink[]> {
    return this.prisma.socialLink.findMany({
      orderBy: { sortOrder: 'asc' },
    });
  }

  private toResponse(
    profile: ProfileWithPortrait,
    socials: SocialLink[],
  ): ProfileResponseDto {
    return {
      name: profile.name,
      greeting: profile.greeting,
      headline: profile.headline,
      bio: profile.bio,
      aboutParagraphs: profile.aboutParagraphs,
      email: profile.email,
      location: profile.location,
      openToWork: profile.openToWork,
      portrait: profile.portrait
        ? {
            src: profile.portrait.url,
            alt: profile.portrait.alt,
            blurDataURL: profile.portrait.blurDataUrl ?? undefined,
          }
        : null,
      socials: socials.map(({ id, platform, url, sortOrder }) => ({
        id,
        platform,
        url,
        sortOrder,
      })),
      aboutImage: profile.aboutImage
        ? {
            src: profile.aboutImage.url,
            alt: profile.aboutImage.alt,
            blurDataURL: profile.aboutImage.blurDataUrl ?? undefined,
          }
        : null,
    };
  }
}
