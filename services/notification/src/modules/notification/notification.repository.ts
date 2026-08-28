import type { Pool } from 'pg';

import type { Notification } from '@/types/db.js';

import type { NotificationCreate } from './notification.types.js';

class NotificationRepository {
  constructor(private readonly pool: Pool) {}

  async create({ userId, title, message, data, type }: NotificationCreate): Promise<Notification> {
    const query = `
      INSERT 
        INTO notifications (user_id, type, title, message, data) 
        VALUES ($1, $2, $3, $4, $5)
      RETURNING *
    `;
    const { rows } = await this.pool.query(query, [userId, type, title, message, data]);
    return rows[0];
  }

  async getByUserId(
    id: string,
    { limit, offset }: { limit: number; offset: number },
  ): Promise<Notification[]> {
    const query = `
      SELECT
        id,
        title,
        message,
        created_at
      FROM notifications
      WHERE user_id = $1
      ORDER BY created_at DESC, id DESC
      LIMIT $2 OFFSET $3
    `;
    const { rows } = await this.pool.query(query, [id, limit, offset]);
    return rows;
  }
}

export default NotificationRepository;
