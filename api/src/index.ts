import "reflect-metadata";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.js";
import { UserModule } from "./modules/user/user.module.js";
import { seedUsers } from "./modules/user/config/seed-users.js";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const client = app.select(UserModule).get(DynamoDBDocumentClient);
  const port = Number(process.env.PORT) || 3000;

  try {
    await seedUsers(client);
    await app.listen(port);
  } catch (error) {
    client.destroy();
    await app.close();
    throw error;
  }

  console.log(`API listening on port ${port}.`);
}

bootstrap().catch((error: unknown) => {
  console.error("Failed to start API:", error);
  process.exitCode = 1;
});
