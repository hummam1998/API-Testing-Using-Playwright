import { APIRequestContext, test as base, expect } from '@playwright/test';
import { createPetstoreClient } from '../clients/petstore.client';
import { UserService } from '../services/user.service';

type ApiFixtures = {
  api: APIRequestContext;
  users: UserService;
};

export const test = base.extend<ApiFixtures>({
  api: async ({}, use) => {
    const client = await createPetstoreClient();
    await use(client);
    await client.dispose();
  },

  users: async ({ api }, use) => {
    await use(new UserService(api));
  },
});

export { expect };
