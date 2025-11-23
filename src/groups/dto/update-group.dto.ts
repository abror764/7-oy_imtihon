import { IsOptional, IsString, MaxLength, IsNumber } from 'class-validator';
export class UpdateGroupDto {
  @IsOptional()
  @IsString()
  @MaxLength(200)
  title?: string;
  @IsOptional()
  @IsNumber()
  fee?: number;
  @IsOptional()
  @IsString()
  teacherId?: string;
}