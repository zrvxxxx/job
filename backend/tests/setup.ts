import dotenv from 'dotenv'
import { afterEach, vi } from 'vitest';

dotenv.config({
  path: '../.env.test',
  override: true,
})

afterEach(() => {
  vi.clearAllMocks();
});