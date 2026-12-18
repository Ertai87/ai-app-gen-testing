import { beforeEach, describe, expect, jest, test } from '@jest/globals';

const userServiceMock = {
  getName: jest.fn(async (_id: string) => ({ name: 'Ada Lovelace' })),
  getAddress: jest.fn(async (_id: string) => ({ address: 'London' })),
  createUser: jest.fn(async ({name, address}: { name: string; address: string }) => ({ name, address, account_id: 'account-456' })),
};

jest.unstable_mockModule('../../../../src/modules/user/service/user.service.js', () => ({
  UserService: jest.fn(() => userServiceMock),
}));

const { UserController } = await import(
  '../../../../src/modules/user/controller/user.controller.js'
);
const { UserService } = await import(
  '../../../../src/modules/user/service/user.service.js'
);

describe('UserController', () => {
  let controller: InstanceType<typeof UserController>;

  beforeEach(() => {
    userServiceMock.getName.mockClear();
    userServiceMock.getAddress.mockClear();
    controller = new UserController(new UserService());
  });

  describe('getName', () => {
    test('gets the requested user name from the service', async () => {
      const result = await controller.getName('account-123');

      expect(result).toEqual({ name: 'Ada Lovelace' });
      expect(userServiceMock.getName).toHaveBeenCalledWith('account-123');
    });
  });

  describe('getAddress', () => {
    test('gets the requested user address from the service', async () => {
      const result = await controller.getAddress('account-123');

      expect(result).toEqual({ address: 'London' });
      expect(userServiceMock.getAddress).toHaveBeenCalledWith('account-123');
    });
  });

  describe('createUser', () => {
    test('creates a new user with the provided name and address', async () => {
      const newUser = { name: 'Grace Hopper', address: 'New York' };

      const result = await controller.createUser(newUser);

      expect(result).toEqual({ ...newUser, account_id: 'account-456' });
      expect(userServiceMock.createUser).toHaveBeenCalledWith(newUser);
    });
  });
});
