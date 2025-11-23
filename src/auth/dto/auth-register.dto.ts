import { IsNotEmpty, IsString, MinLength, IsIn } from 'class-validator';
export class AuthRegisterDto {
  @IsNotEmpty()
  @IsString()
  username: string;
  @IsNotEmpty()
  @IsString()
  @MinLength(6)
  password: string;
  @IsString()
  @IsIn(['admin', 'staff'])
  role: string;
}