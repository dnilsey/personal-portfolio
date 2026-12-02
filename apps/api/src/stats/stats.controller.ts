import { Controller, Get } from '@nestjs/common';
import { ApiOkResponse, ApiTags } from '@nestjs/swagger';
import { StatsResponseDto } from './dto/stats-response.dto';
import { StatsService } from './stats.service';

@ApiTags('stats')
@Controller('stats')
export class StatsController {
  constructor(private readonly statsService: StatsService) {}

  @Get()
  @ApiOkResponse({
    type: StatsResponseDto,
    description: 'About page stats, calculated from experiences and projects',
  })
  getStats(): Promise<StatsResponseDto> {
    return this.statsService.getStats();
  }
}
