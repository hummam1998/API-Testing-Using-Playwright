import { APIRequestContext } from '@playwright/test';
import type { PetstoreUser } from '../data/user.data';

type ApiMessage = { code: number; type?: string; message: string };

/**
 * Thin service layer for user-related Petstore endpoints.
 * Keeps tests clean and focused on behavior.
 */
export class UserService {
  constructor(private readonly client: APIRequestContext) {}

  create(user: PetstoreUser) {
    return this.client.post('/v2/user', {
      headers: { 'Content-Type': 'application/json' },
      data: user,
    });
  }

  createWithArray(users: PetstoreUser[]) {
    return this.client.post('/v2/user/createWithArray', {
      headers: { 'Content-Type': 'application/json' },
      data: users,
    });
  }

  createWithList(users: PetstoreUser[]) {
    return this.client.post('/v2/user/createWithList', {
      headers: { 'Content-Type': 'application/json' },
      data: users,
    });
  }

  get(username: string) {
    return this.client.get(`/v2/user/${encodeURIComponent(username)}`);
  }

  update(username: string, partial: Partial<PetstoreUser>) {
    return this.client.put(`/v2/user/${encodeURIComponent(username)}`, {
      headers: { 'Content-Type': 'application/json' },
      data: { ...partial },
    });
  }

  delete(username: string) {
    return this.client.delete(`/v2/user/${encodeURIComponent(username)}`);
  }

  login(username: string, password: string) {
    const qs = new URLSearchParams({ username, password });
    return this.client.get(`/v2/user/login?${qs.toString()}`);
  }

  logout() {
    return this.client.get('/v2/user/logout');
  }

  /**
   * Utility: create user and ignore if it already exists.
   * Petstore is a public shared API; this reduces flakes.
   */
  async ensure(user: PetstoreUser): Promise<void> {
    const r = await this.create(user);
    // 200 = created, 409 might happen depending on backing impl; tolerate any 2xx.
    if (r.ok()) return;
  }
}

export type { ApiMessage };
