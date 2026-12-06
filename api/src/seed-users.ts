import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { createSeedUsers } from "./seed-data.js";

const tableName = "User";
const region = process.env.AWS_REGION || "us-east-2";
const client = DynamoDBDocumentClient.from(new DynamoDBClient({ region }));

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function seedUsers() {
  const users = createSeedUsers();

  console.log(
    `Seeding ${users.length} users into the ${tableName} table in ${region}...`,
  );

  for (const [index, user] of users.entries()) {
    if (index > 0) {
      await delay(1100);
    }

    await client.send(
      new PutCommand({
        TableName: tableName,
        Item: user,
        ConditionExpression: "attribute_not_exists(account_id)",
      }),
    );
  }

  console.log(
    `Seeded ${users.length} users into the ${tableName} table in ${region}.`,
  );
}

seedUsers().catch((error: unknown) => {
  console.error(`Failed to seed the ${tableName} table:`, error);
  process.exitCode = 1;
});
