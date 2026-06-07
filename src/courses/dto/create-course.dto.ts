import {
  IsString,
  IsNotEmpty,
  IsArray,
  ArrayUnique,
  IsInt,
} from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  grade!: string;

  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  students!: number[];
}
