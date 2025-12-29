import { APIResponse, expect } from '@playwright/test';

/**
 * Common response assertions for API tests.
 */
export async function expectOk(response: APIResponse): Promise<void> {
  expect(response.ok(), `Expected OK but got ${response.status()} ${response.statusText()}`).toBeTruthy();
}

export async function json<T = unknown>(response: APIResponse): Promise<T> {
  return (await response.json()) as T;
}
