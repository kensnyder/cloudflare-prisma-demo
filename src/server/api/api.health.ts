import type { Hono } from 'hono';
import db from '~/server/db.ts';
import type { HonoEnv } from '~/server/env.ts';

export default function api_health(app: Hono<HonoEnv>) {
  app.get('/api/health/check', (c) => c.json({ status: 'Running' }));
  app.get('/api/health/db', async (c) => {
    try {
      const users = await db(c.env).user.findMany({
        select: { id: true, createdAt: true },
        take: 1,
        orderBy: { createdAt: 'asc' },
      });
      if (users.length === 0) {
        return c.json({ error: 'No users found' });
      }
      return c.json({
        seededAt: users[0].createdAt,
        id: users[0].id,
      });
    } catch (e) {
      const error = e as Error;
      return c.json({ error: error.message });
    }
  });
}
