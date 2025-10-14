import { Transform } from 'class-transformer';
import { IsInt, IsString } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @Transform(({ value }) => value.toLowerCase())
  name: string;

  @IsInt()
  creatorId: number;
}
