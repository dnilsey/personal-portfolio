import {
  Body,
  Controller,
  Delete,
  HttpCode,
  HttpStatus,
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
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { SocialService } from './social.service';
import { SocialResponseDto } from './dto/social-response.dto';
import { AdminGuard } from '../auth/admin.guard';
import { CreateSocialDto } from './dto/create-social.dto';
import { UpdateSocialDto } from './dto/update-social.dto';

@ApiTags('socials')
@Controller('socials')
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: SocialResponseDto,
    description: 'The created social profile',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation',
  })
  @ApiConflictResponse({
    description: 'The social platform already exists',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createSocial(@Body() dto: CreateSocialDto): Promise<SocialResponseDto> {
    return this.socialService.createSocial(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: SocialResponseDto,
    description: 'The updated social profile',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or request body failed validation',
  })
  @ApiNotFoundResponse({
    description: 'Social profile not found',
  })
  @ApiConflictResponse({
    description: 'The social platform already exists',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateSocial(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSocialDto,
  ): Promise<SocialResponseDto> {
    return this.socialService.updateSocial(id, dto);
  }

  @Delete()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'All social links were deleted' })
  @ApiUnauthorizedResponse({ description: 'Missing, invalid or expired token' })
  @ApiForbiddenResponse({ description: 'Logged in, but not the admin' })
  deleteAllSocials(): Promise<void> {
    return this.socialService.deleteAllSocials();
  }

  @Delete(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiNoContentResponse({ description: 'The social link was deleted' })
  @ApiBadRequestResponse({ description: 'The id is not a number' })
  @ApiNotFoundResponse({ description: 'Social link not found' })
  @ApiUnauthorizedResponse({ description: 'Missing, invalid or expired token' })
  @ApiForbiddenResponse({ description: 'Logged in, but not the admin' })
  deleteSocial(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.socialService.deleteSocial(id);
  }
}
