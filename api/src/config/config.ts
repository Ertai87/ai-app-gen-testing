import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import type { Provider } from "@nestjs/common";

export function getAwsRegion(): string {
  return process.env.AWS_REGION || "us-east-2";
}

export function createDynamoDBDocumentClient(): DynamoDBDocumentClient {
  return DynamoDBDocumentClient.from(
    new DynamoDBClient({ region: getAwsRegion() }),
  );
}

export const dynamoDBDocumentClientProvider: Provider = {
  provide: DynamoDBDocumentClient,
  useFactory: createDynamoDBDocumentClient,
};
