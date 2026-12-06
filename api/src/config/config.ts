import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import type { Provider } from "@nestjs/common";

export function createDynamoDBDocumentClient(): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: process.env.AWS_REGION || "us-east-2" }),
  );
}

export const dynamoDBDocumentClientProvider: Provider = {
  provide: DynamoDBDocumentClient,
  useFactory: createDynamoDBDocumentClient,
};
