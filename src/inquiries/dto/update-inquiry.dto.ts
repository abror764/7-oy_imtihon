import { IsOptional, IsString } from 'class-validator';
export class UpdateInquiryDto {
  @IsOptional()
  @IsString()
  name?: string;
  @IsOptional()
  @IsString()
  email?: string;
  @IsOptional()
  @IsString()
  phone?: string;
  @IsOptional()
  @IsString()
  message?: string;
  @IsOptional()
  @IsString()
  status?: string;
}