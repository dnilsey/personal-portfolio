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
import { CreateSkillDto } from './dto/create-skill.dto';
import { SkillResponseDto } from './dto/skill-response.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';
import { SkillsService } from './skills.service';

@ApiTags('skills')
@Controller('skills')
export class SkillsController {
  constructor(private readonly skillsService: SkillsService) {}

  @Get()
  @ApiOkResponse({
    type: [SkillResponseDto],
    description: 'All skills, in order',
  })
  getSkills(): Promise<SkillResponseDto[]> {
    return this.skillsService.getSkills();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: SkillResponseDto,
    description: 'The created skill',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation or an area does not exist',
  })
  @ApiConflictResponse({
    description: 'This slug or name is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createSkill(@Body() dto: CreateSkillDto): Promise<SkillResponseDto> {
    return this.skillsService.createSkill(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: SkillResponseDto,
    description: 'The updated skill',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or body, or an area does not exist',
  })
  @ApiNotFoundResponse({
    description: 'Skill not found',
  })
  @ApiConflictResponse({
    description: 'This slug or name is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateSkill(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSkillDto,
  ): Promise<SkillResponseDto> {
    return this.skillsService.updateSkill(id, dto);
  }
}
