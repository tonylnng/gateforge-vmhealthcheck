import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.setGlobalPrefix('healthcheck');
  const port = process.env.PORT || 3000;
  await app.listen(port);
  console.log(`[SiiA.Tonic] siia-health-check running on port ${port}`);
}
bootstrap();
