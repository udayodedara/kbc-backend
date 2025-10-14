import {
  ArrayMaxSize,
  ArrayMinSize,
  IsArray,
  IsInt,
  IsString
} from 'class-validator';

export class CreateQuestionDto {
  @IsString()
  title: string;

  @IsString()
  answer: string;

  @IsInt()
  level: number;

  @IsInt()
  creatorId: number;

  @IsInt()
  categoryId: number;

  @IsArray()
  @ArrayMinSize(4, { message: 'options must contain exactly 4 elements' })
  @ArrayMaxSize(4, { message: 'options must contain exactly 4 elements' })
  @IsString({ each: true, message: 'each option must be a string' })
  options: string[];
}
