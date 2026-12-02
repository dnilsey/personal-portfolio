import { PartialType } from '@nestjs/swagger';
import type { UpdateProjectRequest } from '@portfolio/types';
import { CreateProjectDto } from './create-project.dto';

export class UpdateProjectDto
  extends PartialType(CreateProjectDto, { skipNullProperties: false })
  implements UpdateProjectRequest {}
