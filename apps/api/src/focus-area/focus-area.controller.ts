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
import { CreateFocusAreaDto } from './dto/create-focus-area.dto';
import { FocusAreaResponseDto } from './dto/focus-area-response.dto';
import { UpdateFocusAreaDto } from './dto/update-focus-area.dto';
import { FocusAreaService } from './focus-area.service';

@ApiTags('focus-areas')
@Controller('focus-areas')
export class FocusAreaController {
  constructor(private readonly focusAreaService: FocusAreaService) {}

  @Get()
  @ApiOkResponse({
    type: [FocusAreaResponseDto],
    description: 'All focus areas with their skills, in card order',
  })
  getFocusAreas(): Promise<FocusAreaResponseDto[]> {
    return this.focusAreaService.getFocusAreas();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: FocusAreaResponseDto,
    description: 'The created focus area',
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
  createFocusArea(
    @Body() dto: CreateFocusAreaDto,
  ): Promise<FocusAreaResponseDto> {
    return this.focusAreaService.createFocusArea(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: FocusAreaResponseDto,
    description: 'The updated focus area',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or request body failed validation',
  })
  @ApiNotFoundResponse({
    description: 'Focus area not found',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateFocusArea(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateFocusAreaDto,
  ): Promise<FocusAreaResponseDto> {
    return this.focusAreaService.updateFocusArea(id, dto);
  }
}
