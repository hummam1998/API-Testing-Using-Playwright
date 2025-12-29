export type Env = {
  baseURL: string;
  apiKey: string;
};

/**
 * Central place for environment configuration.
 * Keep defaults safe for local runs, override in CI via env vars.
 */
export function getEnv(): Env {
  return {
    baseURL: process.env.BASE_URL ?? 'https://petstore.swagger.io',
    apiKey: process.env.API_KEY ?? 'special-key',
  };
}
