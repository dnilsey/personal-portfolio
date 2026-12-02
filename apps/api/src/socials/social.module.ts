import { Module } from '@nestjs/common';
import { SocialController } from './social.controller';
import { SocialService } from './social.service';
import { ProfileSocialsController } from './profile-socials.controller';

@Module({
  controllers: [SocialController, ProfileSocialsController],
  providers: [SocialService],
})
export class SocialModule {}
