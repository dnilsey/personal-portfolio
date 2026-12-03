import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateLanguageDto } from './dto/create-language.dto';
import { LanguageResponseDto } from './dto/language-response.dto';
import { UpdateLanguageDto } from './dto/update-language.dto';

@Injectable()
export class LanguagesService {
  constructor(private readonly prisma: PrismaService) {}

  getLanguages(): Promise<LanguageResponseDto[]> {
    return this.prisma.language.findMany({
      orderBy: [{ sortOrder: 'asc' }, { id: 'asc' }],
    });
  }

  async createLanguage(dto: CreateLanguageDto): Promise<LanguageResponseDto> {
    try {
      return await this.prisma.language.create({ data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async updateLanguage(
    id: number,
    dto: UpdateLanguageDto,
  ): Promise<LanguageResponseDto> {
    try {
      return await this.prisma.language.update({ where: { id }, data: dto });
    } catch (error) {
      throw toHttpError(error);
    }
  }
}

function toHttpError(error: unknown): unknown {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return new ConflictException('This language already exists');
      case 'P2025':
        return new NotFoundException('Language not found');
    }
  }
  return error;
}
