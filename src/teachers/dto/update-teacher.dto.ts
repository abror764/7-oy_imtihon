import { IsString, IsOptional, MaxLength, IsEmail } from 'class-validator';
export class UpdateTeacherDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  name?: string;
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsString()
  phone?: string;
}