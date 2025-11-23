import { IsNotEmpty, IsOptional, IsString, MaxLength, IsNumber } from 'class-validator';
export class CreateGroupDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(200)
  title: string;
  @IsOptional()
  @IsNumber()
  fee?: number;
  @IsOptional()
  @IsString()
  teacherId?: string;
}