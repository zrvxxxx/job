import { afterEach, vi } from 'vitest';
import dotenv from 'dotenv'

dotenv.config({
  path: '.env.test',
})

afterEach(() => {
  vi.clearAllMocks();
});