import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
//
import { AppModule } from './app.module.js';
import type { Env } from './config/env.validation.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = app.get<ConfigService<Env, true>>(ConfigService);
  const port = config.get('PORT', { infer: true }); // type: number

  await app.listen(port);
}
await bootstrap();
