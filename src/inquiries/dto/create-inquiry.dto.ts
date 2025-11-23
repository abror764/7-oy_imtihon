import { IsNotEmpty, IsString, IsOptional, IsEmail } from 'class-validator';
export class CreateInquiryDto {
  @IsNotEmpty()
  @IsString()
  name: string;
  @IsOptional()
  @IsEmail()
  email?: string;
  @IsOptional()
  @IsString()
  phone?: string;
  @IsNotEmpty()
  @IsString()
  message: string;
}