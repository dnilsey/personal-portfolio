import { PartialType } from '@nestjs/swagger';
import type { UpdateEducationRequest } from '@portfolio/types';
import { CreateEducationDto } from './create-education.dto';

export class UpdateEducationDto
  extends PartialType(CreateEducationDto, { skipNullProperties: false })
  implements UpdateEducationRequest {}
