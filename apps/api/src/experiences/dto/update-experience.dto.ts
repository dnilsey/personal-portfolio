import { PartialType } from '@nestjs/swagger';
import type { UpdateExperienceRequest } from '@portfolio/types';
import { CreateExperienceDto } from './create-experience.dto';

export class UpdateExperienceDto
  // Validate null like any other value, so required fields can't be set to null.
  extends PartialType(CreateExperienceDto, { skipNullProperties: false })
  implements UpdateExperienceRequest {}
