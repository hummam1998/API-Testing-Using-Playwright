import { test, expect } from '../../fixtures/api.fixture';
import { singleUser } from '../../data/user.data';
import { expectOk, json } from '../../utils/http';
import type { ApiMessage } from '../../services/user.service';

test.describe('Users - update/delete', () => {
  test.beforeEach(async ({ users }: { users: any }) => {
    await users.ensure(singleUser);
  });

  test('update user and verify', async ({ users }: { users: any }) => {
    // Petstore expects the username in path to identify target user.
    // We'll update the firstname as a simple change.
    const patch = { firstName: 'Janet' };

    const updateResponse = await users.update(singleUser.username, patch);
    expect(updateResponse.status()).toBe(200);
    await json<ApiMessage>(updateResponse);

    const getResponse = await users.get(singleUser.username);
    await expectOk(getResponse);

    const user = await json<any>(getResponse);
    expect(user.username).toEqual(singleUser.username);
    expect(user.firstName).toEqual('Janet');
  });

  test('delete user', async ({ users }: { users: any }) => {
    const response = await users.delete(singleUser.username);
    expect(response.status()).toBe(200);

    const body = await json<ApiMessage>(response);
    expect(body.message).toEqual(singleUser.username);
  });
});
