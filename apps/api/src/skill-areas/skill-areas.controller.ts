import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AdminGuard } from '../auth/admin.guard';
import { CreateSkillAreaDto } from './dto/create-skill-area.dto';
import { SkillAreaResponseDto } from './dto/skill-area-response.dto';
import { UpdateSkillAreaDto } from './dto/update-skill-area.dto';
import { SkillAreasService } from './skill-areas.service';

@ApiTags('skill-areas')
@Controller('skill-areas')
export class SkillAreasController {
  constructor(private readonly skillAreasService: SkillAreasService) {}

  @Get()
  @ApiOkResponse({
    type: [SkillAreaResponseDto],
    description: 'All skill areas, in order',
  })
  getSkillAreas(): Promise<SkillAreaResponseDto[]> {
    return this.skillAreasService.getSkillAreas();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: SkillAreaResponseDto,
    description: 'The created skill area',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation',
  })
  @ApiConflictResponse({
    description: 'This slug is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createSkillArea(
    @Body() dto: CreateSkillAreaDto,
  ): Promise<SkillAreaResponseDto> {
    return this.skillAreasService.createSkillArea(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: SkillAreaResponseDto,
    description: 'The updated skill area',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or body',
  })
  @ApiNotFoundResponse({
    description: 'Skill area not found',
  })
  @ApiConflictResponse({
    description: 'This slug is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateSkillArea(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSkillAreaDto,
  ): Promise<SkillAreaResponseDto> {
    return this.skillAreasService.updateSkillArea(id, dto);
  }
}
