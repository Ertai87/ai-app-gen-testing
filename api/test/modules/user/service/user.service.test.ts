import { mockClient } from "aws-sdk-client-mock";
import {
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
} from "@aws-sdk/lib-dynamodb";
import { BadRequestException, NotFoundException } from "@nestjs/common";
import { afterAll, afterEach, describe, expect, it } from "@jest/globals";
import { createDynamoDBDocumentClient } from "../../../../src/config/config.js";
import { UserService } from "../../../../src/modules/user/service/user.service.js";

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

  describe("getUsers", () => {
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
  });

  describe("getUserByAccountId", () => {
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

  describe("createUser", () => {
    it("creates a user with a generated UUID and stores it", async () => {
      const newUser = {
        name: "Jordan Ellis",
        address: "789 Cedar Road, Dayton, OH 45000",
      };
      dynamoMock.on(PutCommand).resolves({});

      const result = await new UserService(
        createDynamoDBDocumentClient(),
      ).createUser(newUser);

      const calls = dynamoMock.commandCalls(PutCommand);

      expect(result).toMatchObject(newUser);
      expect(result.account_id).toMatch(
        /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
      );
      expect(calls).toHaveLength(1);
      expect(calls[0].args[0].input).toEqual({
        TableName: "User",
        Item: result,
      });
    });

    it("rejects users with a blank name or address without storing them", async () => {
      const service = new UserService(createDynamoDBDocumentClient());

      await expect(
        service.createUser({ name: " ", address: "123 Oak Street" }),
      ).rejects.toBeInstanceOf(BadRequestException);
      await expect(
        service.createUser({ name: "Riley Carter", address: "" }),
      ).rejects.toBeInstanceOf(BadRequestException);

      expect(dynamoMock.commandCalls(PutCommand)).toHaveLength(0);
    });
  });
});
