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
import { CreateLanguageDto } from './dto/create-language.dto';
import { LanguageResponseDto } from './dto/language-response.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';
import { LanguagesService } from './languages.service';

@ApiTags('languages')
@Controller('languages')
export class LanguagesController {
  constructor(private readonly languagesService: LanguagesService) {}

  @Get()
  @ApiOkResponse({
    type: [LanguageResponseDto],
    description: 'All languages, in order',
  })
  getLanguages(): Promise<LanguageResponseDto[]> {
    return this.languagesService.getLanguages();
  }

  @Post()
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiCreatedResponse({
    type: LanguageResponseDto,
    description: 'The created language',
  })
  @ApiBadRequestResponse({
    description: 'The body failed validation',
  })
  @ApiConflictResponse({
    description: 'This language already exists',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  createLanguage(@Body() dto: CreateLanguageDto): Promise<LanguageResponseDto> {
    return this.languagesService.createLanguage(dto);
  }

  @Patch(':id')
  @UseGuards(AdminGuard)
  @ApiBearerAuth()
  @ApiOkResponse({
    type: LanguageResponseDto,
    description: 'The updated language',
  })
  @ApiBadRequestResponse({
    description: 'Invalid ID or body',
  })
  @ApiNotFoundResponse({
    description: 'Language not found',
  })
  @ApiConflictResponse({
    description: 'This language already exists',
  })
  @ApiUnauthorizedResponse({
    description: 'Missing, invalid or expired token',
  })
  @ApiForbiddenResponse({
    description: 'Logged in, but not the admin',
  })
  updateLanguage(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLanguageDto,
  ): Promise<LanguageResponseDto> {
    return this.languagesService.updateLanguage(id, dto);
  }
}
