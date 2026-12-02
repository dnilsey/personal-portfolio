import { Module } from '@nestjs/common';
import { FocusAreaController } from './focus-area.controller';
import { FocusAreaService } from './focus-area.service';

@Module({
  controllers: [FocusAreaController],
  providers: [FocusAreaService],
})
export class FocusAreaModule {}
