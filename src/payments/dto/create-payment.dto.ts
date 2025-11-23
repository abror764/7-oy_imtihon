import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
export class CreatePaymentDto {
  @IsNotEmpty()
  @IsNumber()
  amount: number;
  @IsNotEmpty()
  @IsString()
  date: string;
  @IsNotEmpty()
  @IsString()
  studentId: string;
  @IsNotEmpty()
  @IsString()
  groupId: string;
}