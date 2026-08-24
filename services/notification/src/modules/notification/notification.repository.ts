import type { Pool } from 'pg';
import type { NotificationCreate } from './notification.types.js';

class NotificationRepository {
  constructor(private readonly pool: Pool) {}

  async create({ userId, title, message, data, type }: NotificationCreate) {
    const query = `
      INSERT 
        INTO notifications (user_id, type, title, message, data) 
        VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const { rows } = await this.pool.query(query, [userId, type, title, message, data]);
    return rows[0];
  }
}

export default NotificationRepository;
