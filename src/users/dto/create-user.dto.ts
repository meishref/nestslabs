import {
  IsString,
  IsNotEmpty,
  IsEmail,
  IsInt,
  Min,
  MinLength,
  IsArray,
  ArrayUnique,
} from 'class-validator';

export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  firstName!: string;

  @IsString()
  @IsNotEmpty()
  lastName!: string;

  @IsInt()
  @Min(1)
  age!: number;

  @IsString()
  @MinLength(6)
  password!: string;

  @IsEmail()
  email!: string;

  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  courses!: number[];
}
