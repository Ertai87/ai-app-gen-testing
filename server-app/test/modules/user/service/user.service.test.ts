import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { UserService } from '../../../../src/modules/user/service/user.service.js';

describe('UserService', () => {
  const accountId = 'c422ac4f-2cf5-489d-ae2d-2ecc42e12c59';
  let fetchMock: jest.SpiedFunction<typeof fetch>;

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('getName', () => {
    test('gets a user name using the upstream API', async () => {
      fetchMock.mockResolvedValue(
        new Response(
          JSON.stringify({
            account_id: accountId,
            name: 'Ada Lovelace',
            address: 'London',
          }),
          { status: 200 },
        ),
      );
      const service = new UserService();

      const result = await service.getName(accountId);

      expect(result).toEqual({ name: 'Ada Lovelace' });
      expect(fetchMock).toHaveBeenCalledWith(
        `http://localhost:3000/user/get/${accountId}`,
      );
    });

    test('maps an upstream not-found response to NotFoundException', async () => {
      fetchMock.mockResolvedValue(new Response(null, { status: 404 }));
      const service = new UserService();

      await expect(service.getName(accountId)).rejects.toBeInstanceOf(
        NotFoundException,
      );
    });
  });

  describe('getAddress', () => {
    test('gets a user address', async () => {
      fetchMock.mockResolvedValue(
        new Response(
          JSON.stringify({
            account_id: accountId,
            name: 'Ada Lovelace',
            address: 'London',
          }),
          { status: 200 },
        ),
      );
      const service = new UserService();

      const result = await service.getAddress(accountId);

      expect(result).toEqual({ address: 'London' });
    });

    test('maps invalid user data to a bad gateway response', async () => {
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ name: 'Ada Lovelace' }), {
          status: 200,
        }),
      );
      const service = new UserService();

      await expect(service.getAddress(accountId)).rejects.toMatchObject({
        status: 502,
      });
    });
  });

  describe('createUser', () => {
    test('calls the upstream API to create a new user', async () => {
      const newUser = {
        name: 'Grace Hopper',
        address: 'New York',
      };
      fetchMock.mockResolvedValue(
        new Response(
          JSON.stringify({
            account_id: accountId,
            ...newUser,
          }),
          { status: 201 },
        ),
      );
      const service = new UserService();

      const result = await service.createUser(newUser);

      expect(result).toEqual({ account_id: accountId, ...newUser });
      expect(fetchMock).toHaveBeenCalledWith(
        'http://localhost:3000/user/create',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUser),
        },
      );
    });

    test('propagates upstream errors when creating a new user', async () => {
      const errorMessage = 'Internal Server Error';
      const newUser = {
        name: 'Grace Hopper',
        address: 'New York',
      };
      fetchMock.mockResolvedValue(new Response(errorMessage, { status: 500 }));
      const service = new UserService();

      await expect(service.createUser(newUser)).rejects.toMatchObject({
        error: errorMessage,
        status: 500,
      });
    });
  });
});
