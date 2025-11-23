import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TeachersController } from './teachers.controller';
import { TeachersService } from './teachers.service';
import { Teacher } from './teacher.entity';
import { PassportModule } from '@nestjs/passport';
import { RolesGuard } from '../common/roles.guard';
@Module({
  imports: [TypeOrmModule.forFeature([Teacher]), PassportModule],
  controllers: [TeachersController],
  providers: [TeachersService, RolesGuard],
  exports: [TeachersService]
})
export class TeachersModule {}