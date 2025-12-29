import { APIRequestContext, request } from '@playwright/test';
import { getEnv } from '../config/env';

/**
 * Factory that creates an authenticated APIRequestContext for Petstore.
 *
 * NOTE: Petstore is a public demo API; we keep the headers configurable.
 */
export async function createPetstoreClient(): Promise<APIRequestContext> {
  const { baseURL, apiKey } = getEnv();

  return request.newContext({
    baseURL,
    extraHTTPHeaders: {
      api_key: apiKey,
      accept: 'application/json',
    },
  });
}
