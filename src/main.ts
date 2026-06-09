import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch((err) => {
  // log the error and exit with non-zero code
  // ensures the returned Promise is handled
  // and satisfies lint rules requiring a rejection handler
  // (keep minimal and synchronous)
  console.error(err);
  process.exit(1);
});
