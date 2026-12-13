import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
//
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { validate } from './config/env.validation.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // ConfigService is available in every module without importing
      validate, // validate env on startup
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
