import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { getAwsRegion } from "../../../config/config.js";
import { createSeedUsers } from "../seed-data.js";

const tableName = "User";

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

export async function seedUsers(client: DynamoDBDocumentClient): Promise<void> {
  const users = createSeedUsers();
  const region = getAwsRegion();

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
