import type { Hono } from 'hono';
import db from '~/server/db.ts';
import type { HonoEnv } from '~/server/env.ts';

export default function api_votes_list(app: Hono<HonoEnv>) {
  app.get('/api/votes/list', async (c) => {
    const votes = await db(c.env).vote.findMany({
      take: 100,
      orderBy: { createdAt: 'desc' },
    });
    return c.json({ votes });
  });
}
