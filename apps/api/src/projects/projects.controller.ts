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
import { CreateProjectDto } from './dto/create-project.dto';
import { ProjectResponseDto } from './dto/project-response.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { ProjectsService } from './projects.service';

@ApiTags('projects')
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  @ApiOkResponse({
    type: [ProjectResponseDto],
    description: 'Published projects, featured first and then newest',
  })
  getProjects(): Promise<ProjectResponseDto[]> {
    return this.projectsService.getProjects();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: ProjectResponseDto,
    description: 'The created project',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation or the image does not exist',
  })
  @ApiConflictResponse({
    description: 'The slug is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createProject(@Body() dto: CreateProjectDto): Promise<ProjectResponseDto> {
    return this.projectsService.createProject(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: ProjectResponseDto,
    description: 'The updated project',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or body, or the image does not exist',
  })
  @ApiNotFoundResponse({
    description: 'Project not found',
  })
  @ApiConflictResponse({
    description: 'The slug is already used',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateProject(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateProjectDto,
  ): Promise<ProjectResponseDto> {
    return this.projectsService.updateProject(id, dto);
  }
}
