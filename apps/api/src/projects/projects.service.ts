import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../generated/prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { ProjectResponseDto } from './dto/project-response.dto';
import { UpdateProjectDto } from './dto/update-project.dto';

type ProjectWithImage = Prisma.ProjectGetPayload<{ include: { image: true } }>;

@Injectable()
export class ProjectsService {
  constructor(private readonly prisma: PrismaService) {}

  async getProjects(): Promise<ProjectResponseDto[]> {
    const projects = await this.prisma.project.findMany({
      where: { published: true },
      include: { image: true },
      orderBy: [
        { featured: 'desc' },
        { year: 'desc' },
        { sortOrder: 'asc' },
        { id: 'asc' },
      ],
    });
    return projects.map(toProjectResponse);
  }

  async createProject(dto: CreateProjectDto): Promise<ProjectResponseDto> {
    try {
      const project = await this.prisma.project.create({
        data: dto,
        include: { image: true },
      });
      return toProjectResponse(project);
    } catch (error) {
      throw toHttpError(error);
    }
  }

  async updateProject(
    id: number,
    dto: UpdateProjectDto,
  ): Promise<ProjectResponseDto> {
    try {
      const project = await this.prisma.project.update({
        where: { id },
        data: dto,
        include: { image: true },
      });
      return toProjectResponse(project);
    } catch (error) {
      throw toHttpError(error);
    }
  }
}

// Known Prisma errors become HTTP errors; anything else is passed on.
function toHttpError(error: unknown): unknown {
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2002':
        return new ConflictException('This slug is already used');
      case 'P2003':
        return new BadRequestException('That image does not exist');
      case 'P2025':
        return new NotFoundException('Project not found');
    }
  }
  return error;
}

function toProjectResponse(project: ProjectWithImage): ProjectResponseDto {
  return {
    id: project.id,
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    categories: project.categories,
    year: project.year,
    role: project.role,
    tech: project.tech,
    liveUrl: project.liveUrl,
    featured: project.featured,
    image: project.image
      ? {
          src: project.image.url,
          alt: project.image.alt,
          blurDataURL: project.image.blurDataUrl ?? undefined,
        }
      : null,
  };
}
