import { Module } from '@nestjs/common';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { LoggerService } from './user.logger';

@Module({
  controllers: [UserController],
  providers: [UserService, LoggerService],
  exports: [LoggerService],
})
export class UserModule {}
