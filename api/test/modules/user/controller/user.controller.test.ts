import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import type { User } from "../../../../src/modules/user/dto/user.dto.js";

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
  createUser: jest.fn<(user: Omit<User, "account_id">) => Promise<User>>(),
};

jest.unstable_mockModule(
  "../../../../src/modules/user/service/user.service.js",
  () => ({
    UserService: class {
      getUsers = userServiceMock.getUsers;
      getUserByAccountId = userServiceMock.getUserByAccountId;
      createUser = userServiceMock.createUser;
    },
  }),
);

const { UserController } =
  await import("../../../../src/modules/user/controller/user.controller.js");

describe("UserController", () => {
  beforeEach(() => {
    userServiceMock.getUsers.mockReset().mockResolvedValue(users);
    userServiceMock.getUserByAccountId.mockReset().mockResolvedValue(users[0]);
    userServiceMock.createUser.mockReset().mockResolvedValue(users[0]);
  });

  describe("getUsers", () => {
    it("calls the service and returns its result", async () => {
      const controller = new UserController(userServiceMock);

      const result = await controller.getUsers();

      expect(result).toEqual(users);
      expect(userServiceMock.getUsers).toHaveBeenCalledTimes(1);
    });
  });

  describe("getUserByAccountId", () => {
    it("calls the service with the account ID and returns the user", async () => {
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

  describe("createUser", () => {
    it("passes the posted user to the service and returns the created user", async () => {
      const user = { name: "Riley Carter", address: "123 Oak Street" };
      const controller = new UserController(userServiceMock);

      const result = await controller.createUser(user);

      expect(result).toEqual(users[0]);
      expect(userServiceMock.createUser).toHaveBeenCalledTimes(1);
      expect(userServiceMock.createUser).toHaveBeenCalledWith(user);
    });
  });
});
