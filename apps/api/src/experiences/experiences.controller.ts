import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { ExperiencesService } from './experiences.service';
import { AdminGuard } from '../auth/admin.guard';
import { ExperienceResponseDto } from './dto/experience-response.dto';
import { CreateExperienceDto } from './dto/create-experience.dto';

@ApiTags('experiences')
@Controller('experiences')
export class ExperiencesController {
  constructor(private readonly experiencesService: ExperiencesService) {}

  @Get()
  @ApiOkResponse({
    type: [ExperienceResponseDto],
    description: 'All experiences, current role first, then newest to oldest',
  })
  getExperiences() {
    return this.experiencesService.getExperiences();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: ExperienceResponseDto,
    description: 'The created experience',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createExperience(
    @Body() dto: CreateExperienceDto,
  ): Promise<ExperienceResponseDto> {
    return this.experiencesService.createExperience(dto);
  }
}
