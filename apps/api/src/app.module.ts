import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProfileModule } from './profile/profile.module';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ImagesModule } from './images/images.module';
import { SocialModule } from './socials/social.module';
import { StatsModule } from './stats/stats.module';
import { ExperiencesModule } from './experiences/experiences.module';
import { FocusAreaModule } from './focus-area/focus-area.module';
import { ProjectsModule } from './projects/projects.module';
import { SkillAreasModule } from './skill-areas/skill-areas.module';
import { SkillsModule } from './skills/skills.module';
import { EducationModule } from './education/education.module';
import { LanguagesModule } from './languages/languages.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ProfileModule,
    AuthModule,
    ImagesModule,
    SocialModule,
    StatsModule,
    ExperiencesModule,
    FocusAreaModule,
    ProjectsModule,
    SkillAreasModule,
    SkillsModule,
    EducationModule,
    LanguagesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
