import { PartialType } from '@nestjs/swagger';
import type { UpdateFocusAreaRequest } from '@portfolio/types';
import { CreateFocusAreaDto } from './create-focus-area.dto';

export class UpdateFocusAreaDto
  // Validate null like any other value, so required fields can't be set to null.
  extends PartialType(CreateFocusAreaDto, { skipNullProperties: false })
  implements UpdateFocusAreaRequest {}
