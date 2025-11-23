import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
export class CreateStudentDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  firstName: string;
  @IsOptional()
  @IsString()
  @MaxLength(200)
  lastName?: string;
  @IsNotEmpty()
  @IsEmail()
  email: string;
  @IsOptional()
  @IsString()
  phone?: string;
  @IsOptional()
  @IsString()
  groupId?: string;
}