import { PartialType } from '@nestjs/swagger';
import type { UpdateSkillRequest } from '@portfolio/types';
import { CreateSkillDto } from './create-skill.dto';

export class UpdateSkillDto
  extends PartialType(CreateSkillDto, { skipNullProperties: false })
  implements UpdateSkillRequest {}
