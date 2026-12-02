import { PartialType } from '@nestjs/swagger';
import type { UpdateExperienceRequest } from '@portfolio/types';
import { CreateExperienceDto } from './create-experience.dto';

export class UpdateExperienceDto
  extends PartialType(CreateExperienceDto)
  implements UpdateExperienceRequest {}
