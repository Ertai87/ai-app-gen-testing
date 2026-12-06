import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import type { User } from "../../src/seed-data.js";

const users: User[] = [
  {
    account_id: "1f6c19a8-2643-43ae-8dcb-35793681f22a",
    name: "Riley Carter",
    address: "123 Oak Street, Columbus, OH 43000",
  },
];

const userServiceMock = {
  getUsers: jest.fn<() => Promise<User[]>>(),
  getUserByAccountId: jest.fn<(accountId: string) => Promise<User>>(),
};

jest.unstable_mockModule("../../src/service/user.service.js", () => ({
  UserService: class {
    getUsers = userServiceMock.getUsers;
    getUserByAccountId = userServiceMock.getUserByAccountId;
  },
}));

const { UserController } =
  await import("../../src/controller/user.controller.js");

describe("UserController", () => {
  beforeEach(() => {
    userServiceMock.getUsers.mockReset().mockResolvedValue(users);
    userServiceMock.getUserByAccountId.mockReset().mockResolvedValue(users[0]);
  });

  it("calls getUsers and returns the service result", async () => {
    const controller = new UserController(userServiceMock);

    const result = await controller.getUsers();

    expect(result).toEqual(users);
    expect(userServiceMock.getUsers).toHaveBeenCalledTimes(1);
  });

  it("calls getUserByAccountId with the account ID and returns the user", async () => {
    const user = users[0];
    const controller = new UserController(userServiceMock);

    const result = await controller.getUserByAccountId(user.account_id);

    expect(result).toEqual(user);
    expect(userServiceMock.getUserByAccountId).toHaveBeenCalledTimes(1);
    expect(userServiceMock.getUserByAccountId).toHaveBeenCalledWith(
      user.account_id,
    );
  });
});
