import type { Hono } from 'hono';
import db from '~/server/db.ts';
import type { HonoEnv } from '~/server/env.ts';

export default function api_vote(app: Hono<HonoEnv>) {
  app.post('/api/vote', async (c) => {
    const data = await c.req.json();
    const vote = await db(c.env).vote.create({
      data: {
        question: data.question,
        answer: data.answer,
        createdAt: new Date(),
      },
    });
    return c.json({ result: vote });
  });
}
