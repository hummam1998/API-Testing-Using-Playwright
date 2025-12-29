import { test, expect } from '../../fixtures/api.fixture';
import { singleUser, userArray, userList } from '../../data/user.data';
import { json } from '../../utils/http';
import type { ApiMessage } from '../../services/user.service';

test.describe('Users - create', () => {
  test('create single user', async ({ users }: { users: any }) => {
    const response = await users.create(singleUser);
    expect(response.status()).toBe(200);

    const body = await json<ApiMessage>(response);
    expect(body).toMatchObject({ code: 200, message: String(singleUser.id) });
  });

  test('create users with array', async ({ users }: { users: any }) => {
    const response = await users.createWithArray(userArray);
    expect(response.status()).toBe(200);

    const body = await json<ApiMessage>(response);
    expect(body).toMatchObject({ code: 200, message: 'ok' });
  });

  test('create users with list', async ({ users }: { users: any }) => {
    const response = await users.createWithList(userList);
    expect(response.status()).toBe(200);

    const body = await json<ApiMessage>(response);
    expect(body).toMatchObject({ code: 200, message: 'ok' });
  });
});
