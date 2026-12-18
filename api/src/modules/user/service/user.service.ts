import { randomUUID } from "node:crypto";
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  type ScanCommandInput,
} from "@aws-sdk/lib-dynamodb";
import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import type { CreateUserDto } from "../dto/create-user.dto.js";
import { User } from "../dto/user.dto.js";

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
        users.push(User.toUser(item));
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

    return User.toUser(response.Item);
  }

  async createUser(user: CreateUserDto): Promise<User> {
    if (
      !user ||
      typeof user.name !== "string" ||
      user.name.trim().length === 0 ||
      typeof user.address !== "string" ||
      user.address.trim().length === 0
    ) {
      throw new BadRequestException("Name and address are required.");
    }

    const newUser: User = {
      account_id: randomUUID(),
      name: user.name,
      address: user.address,
    };

    await this.client.send(
      new PutCommand({
        TableName: this.tableName,
        Item: newUser,
      }),
    );

    return newUser;
  }
}
