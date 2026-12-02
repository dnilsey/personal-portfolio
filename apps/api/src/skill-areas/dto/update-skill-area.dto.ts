import { PartialType } from '@nestjs/swagger';
import type { UpdateSkillAreaRequest } from '@portfolio/types';
import { CreateSkillAreaDto } from './create-skill-area.dto';

export class UpdateSkillAreaDto
  extends PartialType(CreateSkillAreaDto, { skipNullProperties: false })
  implements UpdateSkillAreaRequest {}
