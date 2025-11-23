import { Controller, Post, Body, UsePipes, ValidationPipe, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthRegisterDto } from './dto/auth-register.dto';
import { AuthLoginDto } from './dto/auth-login.dto';
import { LocalAuthGuard } from './local.guard';
@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}
  @Post('register')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  register(@Body() dto: AuthRegisterDto) {
    return this.service.register(dto.username, dto.password, dto.role || 'staff');
  }
  @Post('login')
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  async login(@Body() dto: AuthLoginDto) {
    const user = await this.service.validate(dto.username, dto.password);
    if (!user) throw new Error('Unauthorized');
    return this.service.login(user);
  }
}