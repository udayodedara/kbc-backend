import { IsInt, IsString } from 'class-validator';

export class CreateOptionDto {
  @IsString()
  title: string;

  @IsInt()
  questionId: number;

  @IsInt()
  creatorId: number;
}
