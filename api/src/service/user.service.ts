import {
  DynamoDBDocumentClient,
  GetCommand,
  ScanCommand,
  type ScanCommandInput,
} from "@aws-sdk/lib-dynamodb";
import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import type { User } from "../seed-data.js";

@Injectable()
export class UserService {
  private readonly tableName = "User";

  constructor(
    @Inject(DynamoDBDocumentClient)
    private readonly client: DynamoDBDocumentClient,
  ) {}

  async getUsers(): Promise<User[]> {
    const users: User[] = [];
    let lastEvaluatedKey: ScanCommandInput["ExclusiveStartKey"];

    do {
      const response = await this.client.send(
        new ScanCommand({
          TableName: this.tableName,
          ExclusiveStartKey: lastEvaluatedKey,
        }),
      );

      for (const item of response.Items ?? []) {
        users.push(this.toUser(item));
      }

      lastEvaluatedKey = response.LastEvaluatedKey;
    } while (lastEvaluatedKey);

    return users;
  }

  async getUserByAccountId(accountId: string): Promise<User> {
    const response = await this.client.send(
      new GetCommand({
        TableName: this.tableName,
        Key: { account_id: accountId },
      }),
    );

    if (!response.Item) {
      throw new NotFoundException(
        `User with account ID ${accountId} was not found.`,
      );
    }

    return this.toUser(response.Item);
  }

  private toUser(item: Record<string, unknown>): User {
    const { account_id, name, address } = item;

    if (
      typeof account_id !== "string" ||
      account_id.trim().length === 0 ||
      typeof name !== "string" ||
      name.trim().length === 0 ||
      typeof address !== "string" ||
      address.trim().length === 0
    ) {
      throw new Error(
        "DynamoDB returned a User item with missing or invalid fields.",
      );
    }

    return { account_id, name, address };
  }
}
