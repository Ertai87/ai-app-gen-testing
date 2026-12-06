import { mockClient } from "aws-sdk-client-mock";
import {
  DynamoDBDocumentClient,
  GetCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";
import { NotFoundException } from "@nestjs/common";
import { afterAll, afterEach, describe, expect, it } from "@jest/globals";
import { createDynamoDBDocumentClient } from "../../src/config/config.js";
import { UserService } from "../../src/service/user.service.js";

const firstUser = {
  account_id: "1f6c19a8-2643-43ae-8dcb-35793681f22a",
  name: "Riley Carter",
  address: "123 Oak Street, Columbus, OH 43000",
};

const secondUser = {
  account_id: "32a4a48f-165d-4c6a-9ea1-aaf70842d78d",
  name: "Avery Bennett",
  address: "456 Maple Avenue, Dayton, OH 45000",
};

describe("UserService", () => {
  const dynamoMock = mockClient(DynamoDBDocumentClient);

  afterEach(() => {
    dynamoMock.reset();
  });

  afterAll(() => {
    dynamoMock.restore();
  });

  it("follows a DynamoDB pagination key and returns all pages", async () => {
    const paginationKey = { account_id: secondUser.account_id };
    dynamoMock
      .on(ScanCommand)
      .resolvesOnce({ Items: [firstUser], LastEvaluatedKey: paginationKey })
      .resolvesOnce({ Items: [secondUser] });

    const result = await new UserService(
      createDynamoDBDocumentClient(),
    ).getUsers();

    const calls = dynamoMock.commandCalls(ScanCommand);

    expect(result).toEqual([firstUser, secondUser]);
    expect(calls).toHaveLength(2);
    expect(calls[0].args[0].input).toEqual({
      TableName: "User",
      ExclusiveStartKey: undefined,
    });
    expect(calls[1].args[0].input).toEqual({
      TableName: "User",
      ExclusiveStartKey: paginationKey,
    });
  });

  it("returns items when DynamoDB has no more pages", async () => {
    dynamoMock.on(ScanCommand).resolves({ Items: [firstUser] });

    const result = await new UserService(
      createDynamoDBDocumentClient(),
    ).getUsers();

    const calls = dynamoMock.commandCalls(ScanCommand);

    expect(result).toEqual([firstUser]);
    expect(calls).toHaveLength(1);
    expect(calls[0].args[0].input).toEqual({
      TableName: "User",
      ExclusiveStartKey: undefined,
    });
  });

  it("returns a user for a matching account ID", async () => {
    dynamoMock.on(GetCommand).resolves({ Item: firstUser });

    const result = await new UserService(
      createDynamoDBDocumentClient(),
    ).getUserByAccountId(firstUser.account_id);

    const calls = dynamoMock.commandCalls(GetCommand);

    expect(result).toEqual(firstUser);
    expect(calls).toHaveLength(1);
    expect(calls[0].args[0].input).toEqual({
      TableName: "User",
      Key: { account_id: firstUser.account_id },
    });
  });

  it("throws NotFoundException when the account ID is unknown", async () => {
    const accountId = "unknown-account-id";
    dynamoMock.on(GetCommand).resolves({});

    await expect(
      new UserService(createDynamoDBDocumentClient()).getUserByAccountId(
        accountId,
      ),
    ).rejects.toBeInstanceOf(NotFoundException);

    const calls = dynamoMock.commandCalls(GetCommand);

    expect(calls).toHaveLength(1);
    expect(calls[0].args[0].input).toEqual({
      TableName: "User",
      Key: { account_id: accountId },
    });
  });
});
