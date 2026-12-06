import { beforeEach, describe, expect, jest, test } from '@jest/globals';

const userServiceMock = {
  getName: jest.fn(async (_id: string) => ({ name: 'Ada Lovelace' })),
  getAddress: jest.fn(async (_id: string) => ({ address: 'London' })),
};

jest.unstable_mockModule('../../src/service/user.service.js', () => ({
  UserService: jest.fn(() => userServiceMock),
}));

const { UserController } = await import(
  '../../src/controller/user.controller.js'
);
const { UserService } = await import('../../src/service/user.service.js');

describe('UserController', () => {
  let controller: InstanceType<typeof UserController>;

  beforeEach(() => {
    userServiceMock.getName.mockClear();
    userServiceMock.getAddress.mockClear();
    controller = new UserController(new UserService());
  });

  test('gets the requested user name from the service', async () => {
    const result = await controller.getName('account-123');

    expect(result).toEqual({ name: 'Ada Lovelace' });
    expect(userServiceMock.getName).toHaveBeenCalledWith('account-123');
  });

  test('gets the requested user address from the service', async () => {
    const result = await controller.getAddress('account-123');

    expect(result).toEqual({ address: 'London' });
    expect(userServiceMock.getAddress).toHaveBeenCalledWith('account-123');
  });
});
