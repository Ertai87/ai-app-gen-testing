import {
  afterEach,
  beforeEach,
  describe,
  expect,
  jest,
  test,
} from '@jest/globals';
import { NotFoundException } from '@nestjs/common';
import { UserService } from '../../src/service/user.service.js';

describe('UserService', () => {
  const accountId = 'c422ac4f-2cf5-489d-ae2d-2ecc42e12c59';
  let fetchMock: jest.SpiedFunction<typeof fetch>;

  beforeEach(() => {
    fetchMock = jest.spyOn(globalThis, 'fetch');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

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

  test('maps an upstream not-found response to NotFoundException', async () => {
    fetchMock.mockResolvedValue(new Response(null, { status: 404 }));
    const service = new UserService();

    await expect(service.getName(accountId)).rejects.toBeInstanceOf(
      NotFoundException,
    );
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
