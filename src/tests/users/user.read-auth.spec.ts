import { test, expect } from '../../fixtures/api.fixture';
import { singleUser } from '../../data/user.data';
import { expectOk, json } from '../../utils/http';
import type { ApiMessage } from '../../services/user.service';

test.describe('Users - read/auth', () => {
  test.beforeEach(async ({ users }: { users: any }) => {
    await users.ensure(singleUser);
  });

  test('get user by username', async ({ users }: { users: any }) => {
    const response = await users.get(singleUser.username);
    await expectOk(response);

    const user = await json<any>(response);
    expect(user.username).toEqual(singleUser.username);
    expect(user.email).toEqual(singleUser.email);
  });

  test('login user', async ({ users }: { users: any }) => {
    const response = await users.login(singleUser.username, singleUser.password!);
    await expectOk(response);

    const body = await json<ApiMessage>(response);
    expect(body.code).toBe(200);
    expect(body.message).toContain('logged in user session');
  });

  test('logout user', async ({ users }: { users: any }) => {
    const response = await users.logout();
    await expectOk(response);

    const body = await json<ApiMessage>(response);
    expect(body).toMatchObject({ code: 200, message: 'ok' });
  });
});
