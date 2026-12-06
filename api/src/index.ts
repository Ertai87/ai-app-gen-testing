import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.PORT) || 3000;

  await app.listen(port);
  console.log(`API listening on port ${port}.`);
}

bootstrap().catch((error: unknown) => {
  console.error("Failed to start API:", error);
  process.exitCode = 1;
});
