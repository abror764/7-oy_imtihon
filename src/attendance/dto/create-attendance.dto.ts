import { IsNotEmpty, IsString, ArrayUnique, IsArray, IsOptional } from 'class-validator';
export class CreateAttendanceDto {
  @IsNotEmpty()
  @IsString()
  groupId: string;
  @IsNotEmpty()
  @IsString()
  date: string;
  @IsArray()
  @ArrayUnique()
  @IsOptional()
  presentStudentIds?: string[];
}