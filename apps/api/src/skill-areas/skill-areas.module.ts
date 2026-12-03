import { Module } from '@nestjs/common';
import { SkillAreasController } from './skill-areas.controller';
import { SkillAreasService } from './skill-areas.service';

@Module({
  controllers: [SkillAreasController],
  providers: [SkillAreasService],
})
export class SkillAreasModule {}
