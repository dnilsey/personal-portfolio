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
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { AdminGuard } from '../auth/admin.guard';
import { CreateEducationDto } from './dto/create-education.dto';
import { EducationResponseDto } from './dto/education-response.dto';
import { UpdateEducationDto } from './dto/update-education.dto';
import { EducationService } from './education.service';

@ApiTags('education')
@Controller('education')
export class EducationController {
  constructor(private readonly educationService: EducationService) {}

  @Get()
  @ApiOkResponse({
    type: [EducationResponseDto],
    description: 'All education entries, in order',
  })
  getEducation(): Promise<EducationResponseDto[]> {
    return this.educationService.getEducation();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: EducationResponseDto,
    description: 'The created education',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation or the years are out of order',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createEducation(
    @Body() dto: CreateEducationDto,
  ): Promise<EducationResponseDto> {
    return this.educationService.createEducation(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: EducationResponseDto,
    description: 'The updated education',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or body, or the years are out of order',
  })
  @ApiNotFoundResponse({
    description: 'Education not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateEducation(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEducationDto,
  ): Promise<EducationResponseDto> {
    return this.educationService.updateEducation(id, dto);
  }
}
