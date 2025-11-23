import { IsString, IsNotEmpty, IsOptional, MaxLength, IsEmail } from 'class-validator';
export class CreateTeacherDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  name: string;
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsString()
  phone?: string;
}