import { mockClient } from "aws-sdk-client-mock";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { afterAll, afterEach, describe, expect, it, jest } from "@jest/globals";
import { createDynamoDBDocumentClient } from "../../../../src/config/config.js";
import { seedUsers } from "../../../../src/modules/user/config/seed-users.js";

describe("seedUsers", () => {
  const dynamoMock = mockClient(DynamoDBDocumentClient);

  afterEach(() => {
    dynamoMock.reset();
    jest.useRealTimers();
  });

  afterAll(() => {
    dynamoMock.restore();
  });

  it("seeds users without overwriting existing IDs", async () => {
    jest.useFakeTimers();
    jest.spyOn(console, "log").mockImplementation(() => {});
    dynamoMock.on(PutCommand).resolves({});

    const seeding = seedUsers(createDynamoDBDocumentClient());

    await jest.advanceTimersByTimeAsync(1100 * 49);
    await seeding;

    const calls = dynamoMock.commandCalls(PutCommand);

    expect(calls).toHaveLength(50);
    expect(calls[0].args[0].input).toMatchObject({
      TableName: "User",
      ConditionExpression: "attribute_not_exists(account_id)",
    });
  });
});
