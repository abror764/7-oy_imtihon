import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';
export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  firstName?: string;
  @IsOptional()
  @IsString()
  @MaxLength(200)
  lastName?: string;
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsString()
  phone?: string;
  @IsOptional()
  @IsString()
  groupId?: string;
}