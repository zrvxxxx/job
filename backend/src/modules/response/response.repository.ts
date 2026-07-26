import type { Pool } from "pg";

class ResponseRepository {
  constructor(private readonly pool: Pool) {}
}

export default ResponseRepository